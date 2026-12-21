import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {
  createBarkTexture,
  createCloudTexture,
  createConcreteTexture,
  createDirtPatchTexture,
  createGlowTexture,
  createGrassTexture,
  createHillsTexture,
  createLotusTexture,
  createRoadTexture,
  createTuftTexture,
  createWhitewashTexture,
  createWoodTexture,
} from './pixel'
import {
  createFoliageSet,
  createSmallTree,
  createWillow,
  type FoliageUniforms,
  type TreeCollider,
} from './foliage'
import { mulberry32, range } from './rng'

export interface WorldHandle {
  colliders: TreeCollider[]
  leftBoundary: (z: number) => number
  update(elapsed: number): void
}

const SUN_DIR = new THREE.Vector3(-0.42, 0.46, -0.78).normalize()
const ROAD_HALF = 3.3
const SHORE_MARGIN = 7.0
const SHORE_Z = -9.6
const FOG_COLOR = 0xe3f2f2

// road centerline control points [x, z], ordered far -> near
const ROAD_PTS: [number, number][] = [
  [-3.5, -175],
  [-3.2, -130],
  [-2.4, -100],
  [-0.8, -70],
  [0.4, -60],
  [2.6, -30],
  [5.2, -14],
  [6.8, -6],
  [8.4, 4],
  [11.0, 13],
  [16.0, 24],
]

function roadXAtZ(z: number): number {
  const pts = ROAD_PTS
  if (z <= pts[0][1]) return pts[0][0]
  if (z >= pts[pts.length - 1][1]) return pts[pts.length - 1][0]
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, z1] = pts[i]
    const [x2, z2] = pts[i + 1]
    if (z >= z1 && z <= z2) {
      const k = (z - z1) / (z2 - z1)
      const sk = k * k * (3 - 2 * k)
      return x1 + (x2 - x1) * sk
    }
  }
  return pts[pts.length - 1][0]
}

function shoreXAtZ(z: number): number {
  return roadXAtZ(z) - SHORE_MARGIN
}

interface RoadSample {
  s: number
  p: THREE.Vector3
  t: THREE.Vector3
  r: THREE.Vector3
}

function buildRoadSamples(): { samples: RoadSample[]; length: number } {
  const pts = [...ROAD_PTS].reverse().map(([x, z]) => new THREE.Vector3(x, 0, z))
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5)
  const length = curve.getLength()
  const count = 260
  const samples: RoadSample[] = []
  for (let i = 0; i <= count; i++) {
    const u = i / count
    const p = curve.getPointAt(u)
    const t = curve.getTangentAt(u).normalize()
    const r = new THREE.Vector3(-t.z, 0, t.x).normalize()
    samples.push({ s: length * u, p, t, r })
  }
  return { samples, length }
}

function sampleAtS(samples: RoadSample[], length: number, s: number): RoadSample {
  const clamped = Math.min(length, Math.max(0, s))
  const idxF = (clamped / length) * (samples.length - 1)
  const i = Math.min(samples.length - 2, Math.floor(idxF))
  const k = idxF - i
  const a = samples[i]
  const b = samples[i + 1]
  const p = a.p.clone().lerp(b.p, k)
  const t = a.t.clone().lerp(b.t, k).normalize()
  const r = new THREE.Vector3(-t.z, 0, t.x).normalize()
  return { s: clamped, p, t, r }
}

function sampleAtZ(samples: RoadSample[], z: number): RoadSample {
  let best = samples[0]
  let bd = Infinity
  for (const sm of samples) {
    const d = Math.abs(sm.p.z - z)
    if (d < bd) {
      bd = d
      best = sm
    }
  }
  return best
}

function offsetPos(sm: RoadSample, lateral: number, y = 0): THREE.Vector3 {
  return new THREE.Vector3(sm.p.x + sm.r.x * lateral, y, sm.p.z + sm.r.z * lateral)
}

function buildRibbon(
  samples: RoadSample[],
  center: number,
  halfWidth: number,
  y: number,
  uPerMeter: number,
  vRepeat: number,
): THREE.BufferGeometry {
  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []
  for (let i = 0; i < samples.length; i++) {
    const sm = samples[i]
    const lx = sm.p.x + sm.r.x * (center - halfWidth)
    const lz = sm.p.z + sm.r.z * (center - halfWidth)
    const rx = sm.p.x + sm.r.x * (center + halfWidth)
    const rz = sm.p.z + sm.r.z * (center + halfWidth)
    positions.push(lx, y, lz, rx, y, rz)
    uvs.push(sm.s * uPerMeter, 0, sm.s * uPerMeter, vRepeat)
    if (i < samples.length - 1) {
      const a = i * 2
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

export function buildWorld(scene: THREE.Scene): WorldHandle {
  const colliders: TreeCollider[] = []
  scene.background = new THREE.Color(0xcfe9f5)
  scene.fog = new THREE.Fog(FOG_COLOR, 60, 270)
  const { samples, length: roadLength } = buildRoadSamples()

  // ---- lights ----
  const hemi = new THREE.HemisphereLight(0xfff9e6, 0x56803a, 1.4)
  scene.add(hemi)

  const sun = new THREE.DirectionalLight(0xfff2c8, 3.5)
  sun.position.copy(SUN_DIR).multiplyScalar(70)
  sun.target.position.set(0, 0, 0)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.camera.left = -32
  sun.shadow.camera.right = 32
  sun.shadow.camera.top = 32
  sun.shadow.camera.bottom = -32
  sun.shadow.camera.near = 10
  sun.shadow.camera.far = 160
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.03
  scene.add(sun)
  scene.add(sun.target)

  const fill = new THREE.DirectionalLight(0xc8e4ff, 0.25)
  fill.position.set(20, 12, 24)
  scene.add(fill)

  // ---- sky ----
  const skyMat = new THREE.ShaderMaterial({
    uniforms: { uSunDir: { value: SUN_DIR.clone() } },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform vec3 uSunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -0.05, 1.0);
        vec3 horizon = vec3(0.84, 0.93, 0.96);
        vec3 mid = vec3(0.56, 0.82, 0.95);
        vec3 zenith = vec3(0.32, 0.63, 0.89);
        vec3 col = mix(horizon, mid, smoothstep(0.0, 0.20, h));
        col = mix(col, zenith, smoothstep(0.20, 0.7, h));
        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        col += vec3(1.0, 0.93, 0.68) * pow(sd, 24.0) * 0.5;
        col += vec3(1.0, 0.96, 0.82) * pow(sd, 6.0) * 0.15;
        col = min(col, vec3(1.5));
        gl_FragColor = vec4(pow(col, vec3(2.2)), 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
  })
  const sky = new THREE.Mesh(new THREE.SphereGeometry(520, 24, 16), skyMat)
  scene.add(sky)

  // ---- summer clouds ----
  const cloudTexA = createCloudTexture(201)
  const cloudTexB = createCloudTexture(307)
  const clouds: { mesh: THREE.Mesh; baseX: number; speed: number }[] = []
  const cloudDefs: [number, number, number, number, 'A' | 'B'][] = [
    [-180, 95, -310, 1.2, 'B'],
    [-90, 70, -300, 1.0, 'A'],
    [60, 188, -315, 1.25, 'A'],
    [150, 172, -310, 1.1, 'B'],
    [235, 190, -320, 1.15, 'A'],
    [10, 215, -330, 1.0, 'B'],
    [-30, 150, -300, 0.9, 'B'],
    [125, 120, -305, 0.95, 'A'],
  ]
  const cloudGeo = new THREE.PlaneGeometry(120, 45)
  const cloudMatA = new THREE.MeshBasicMaterial({
    map: cloudTexA,
    transparent: true,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  })
  const cloudMatB = new THREE.MeshBasicMaterial({
    map: cloudTexB,
    transparent: true,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  })
  cloudDefs.forEach(([cx, cy, cz, sc, variant], i) => {
    const mesh = new THREE.Mesh(cloudGeo, variant === 'A' ? cloudMatA : cloudMatB)
    mesh.position.set(cx, cy, cz)
    mesh.scale.set(sc, sc, 1)
    mesh.renderOrder = 1
    scene.add(mesh)
    clouds.push({ mesh, baseX: cx, speed: 0.35 + (i % 3) * 0.12 })
  })

  // ---- far hills ----
  const hillsTex = createHillsTexture()
  const hills = new THREE.Mesh(
    new THREE.PlaneGeometry(760, 96),
    new THREE.MeshBasicMaterial({
      map: hillsTex,
      transparent: true,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    }),
  )
  hills.position.set(0, 46, -168)
  scene.add(hills)

  // ---- lake ----
  const waterUniforms = { uTime: { value: 0 } }
  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform float uTime;
      varying vec3 vWorld;
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      void main() {
        vec2 p = vWorld.xz;
        float t = uTime;
        float w1 = sin(p.y * 0.42 + t * 0.7 + sin(p.x * 0.06 + t * 0.2) * 1.6);
        float w2 = sin(p.y * 1.25 - t * 1.1 + p.x * 0.035);
        float v = w1 * 0.55 + w2 * 0.45;
        vec2 cell = floor(vec2(p.x * 0.5, p.y * 1.5));
        float h = hash(cell + floor(t * 1.8) * 0.37);
        float sparkle = step(0.88, h) * step(0.35, w2 * 0.5 + 0.5);
        vec3 deep = vec3(0.22, 0.58, 0.74);
        vec3 mid = vec3(0.34, 0.74, 0.86);
        vec3 light = vec3(0.60, 0.88, 0.94);
        vec3 hi = vec3(0.96, 1.0, 0.97);
        vec3 col = deep;
        col = mix(col, mid, step(0.1, v));
        col = mix(col, light, step(0.55, v));
        col = mix(col, hi, sparkle * 0.85);
        float dist = clamp((-p.y - 20.0) / 120.0, 0.0, 1.0);
        col = mix(col, vec3(0.82, 0.93, 0.94), smoothstep(0.35, 1.0, dist) * 0.85);
        float edge = smoothstep(-13.2, -9.9, p.y);
        col = mix(col, vec3(0.20, 0.48, 0.60), edge * 0.45);
        gl_FragColor = vec4(pow(col, vec3(2.2)), 1.0);
      }
    `,
  })
  const water = new THREE.Mesh(new THREE.PlaneGeometry(700, 172), waterMat)
  water.rotation.x = -Math.PI / 2
  water.position.set(0, -0.12, -95.6)
  scene.add(water)

  // ---- land (everything right of the shoreline, plus the foreground lawn) ----
  const landPositions: number[] = []
  const landUvs: number[] = []
  const landIndices: number[] = []
  const zRows: number[] = []
  for (let z = 46; z > SHORE_Z; z -= 2) zRows.push(z)
  zRows.push(SHORE_Z)
  for (let z = SHORE_Z - 0.2; z >= -178; z -= 2) zRows.push(z)
  for (let i = 0; i < zRows.length; i++) {
    const z = zRows[i]
    const xl = z > SHORE_Z ? -140 : shoreXAtZ(z)
    const xr = 140
    landPositions.push(xl, 0, z, xr, 0, z)
    landUvs.push(xl / 2.4, z / 2.4, xr / 2.4, z / 2.4)
    if (i < zRows.length - 1) {
      const a = i * 2
      landIndices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    }
  }
  const landGeo = new THREE.BufferGeometry()
  landGeo.setAttribute('position', new THREE.Float32BufferAttribute(landPositions, 3))
  landGeo.setAttribute('uv', new THREE.Float32BufferAttribute(landUvs, 2))
  landGeo.setIndex(landIndices)
  landGeo.computeVertexNormals()
  const land = new THREE.Mesh(
    landGeo,
    new THREE.MeshLambertMaterial({ map: createGrassTexture(), side: THREE.DoubleSide }),
  )
  land.receiveShadow = true
  scene.add(land)

  // ---- shoreline retaining edge ----
  const shorePts: THREE.Vector3[] = []
  const cornerX = shoreXAtZ(SHORE_Z - 0.2)
  for (let x = -140; x < cornerX - 2; x += 10) shorePts.push(new THREE.Vector3(x, 0.015, SHORE_Z - 0.02))
  shorePts.push(new THREE.Vector3(cornerX, 0.015, SHORE_Z - 0.15))
  for (let z = SHORE_Z - 1.2; z >= -174; z -= 2.4) {
    shorePts.push(new THREE.Vector3(shoreXAtZ(z) + 0.02, 0.015, z))
  }
  const shoreEdge = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(shorePts), 200, 0.09, 4, false),
    new THREE.MeshLambertMaterial({ color: 0xc2bdab }),
  )
  scene.add(shoreEdge)

  // ---- road, curbs ----
  const roadTex = createRoadTexture()
  roadTex.repeat.set(1, 1)
  const road = new THREE.Mesh(
    buildRibbon(samples, 0, ROAD_HALF, 0.02, 0.2, 2),
    new THREE.MeshLambertMaterial({ map: roadTex, side: THREE.DoubleSide }),
  )
  road.receiveShadow = true
  scene.add(road)

  const curbMat = new THREE.MeshLambertMaterial({ color: 0xc4bfab, side: THREE.DoubleSide })
  for (const side of [-1, 1]) {
    const curb = new THREE.Mesh(
      buildRibbon(samples, side * (ROAD_HALF + 0.13), 0.11, 0.065, 0.2, 1),
      curbMat,
    )
    curb.receiveShadow = true
    scene.add(curb)
  }

  // ---- fence posts & chains along both sides of the road ----
  const postMat = new THREE.MeshLambertMaterial({ map: createConcreteTexture() })
  const chainMat = new THREE.MeshLambertMaterial({ color: 0x2e2a25 })
  const postPositions: THREE.Vector3[] = []
  const chainGeos: THREE.BufferGeometry[] = []
  for (const side of [-1, 1]) {
    const lateral = side * (ROAD_HALF + 0.55)
    let prev: THREE.Vector3 | null = null
    for (let s = 4; s < roadLength - 4; s += 2.7) {
      const sm = sampleAtS(samples, roadLength, s)
      const pos = offsetPos(sm, lateral)
      postPositions.push(pos)
      if (prev) {
        const curve = new THREE.CatmullRomCurve3([
          prev.clone().setY(0.6),
          prev.clone().lerp(pos, 0.5).setY(0.3),
          pos.clone().setY(0.6),
        ])
        chainGeos.push(new THREE.TubeGeometry(curve, 4, 0.028, 4, false))
      }
      prev = pos
    }
  }
  const postMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.2, 0.68, 0.2),
    postMat,
    postPositions.length,
  )
  const capMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.26, 0.07, 0.26),
    postMat,
    postPositions.length,
  )
  const mat4 = new THREE.Matrix4()
  postPositions.forEach((p, i) => {
    postMesh.setMatrixAt(i, mat4.makeTranslation(p.x, 0.34, p.z))
    capMesh.setMatrixAt(i, mat4.makeTranslation(p.x, 0.71, p.z))
  })
  postMesh.castShadow = true
  capMesh.castShadow = true
  postMesh.frustumCulled = false
  capMesh.frustumCulled = false
  scene.add(postMesh)
  scene.add(capMesh)
  const mergedChains = mergeGeometries(chainGeos, false)
  chainGeos.forEach((g) => g.dispose())
  if (mergedChains) {
    const chains = new THREE.Mesh(mergedChains, chainMat)
    chains.castShadow = true
    scene.add(chains)
  }

  // ---- benches ----
  const benchWood = new THREE.MeshLambertMaterial({ map: createWoodTexture(), color: 0xd2ad76 })
  const benchMetal = new THREE.MeshLambertMaterial({ color: 0x3b3a36 })
  const addBenchAt = (z: number, lateral: number) => {
    const sm = sampleAtZ(samples, z)
    const g = new THREE.Group()
    g.position.copy(offsetPos(sm, lateral))
    g.rotation.y = Math.atan2(-sm.t.z, sm.t.x)
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.07, 0.48), benchWood)
    seat.position.y = 0.45
    seat.castShadow = true
    seat.receiveShadow = true
    g.add(seat)
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.44, 0.06), benchWood)
    back.position.set(0, 0.73, 0.25)
    back.rotation.x = 0.16
    back.castShadow = true
    g.add(back)
    for (const sx of [-0.68, 0.68]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.45, 0.46), benchMetal)
      leg.position.set(sx, 0.225, 0)
      leg.castShadow = true
      g.add(leg)
    }
    scene.add(g)
  }
  addBenchAt(-13.5, -(ROAD_HALF + 2.1))
  addBenchAt(-34, -(ROAD_HALF + 2.2))
  addBenchAt(-32, ROAD_HALF + 2.4)
  addBenchAt(-52, ROAD_HALF + 2.5)

  // ---- rowboat drifting on the lake ----
  const boat = new THREE.Group()
  const boatWood = new THREE.MeshLambertMaterial({ map: createWoodTexture(), color: 0xc39a62 })
  const boatDark = new THREE.MeshLambertMaterial({ color: 0x4a3826 })
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.32, 2.9, 6, 1, false), boatWood)
  hull.rotation.z = Math.PI / 2
  hull.scale.set(0.44, 1, 0.95)
  hull.position.y = 0.14
  hull.castShadow = true
  boat.add(hull)
  const keel = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.05, 0.5), boatDark)
  keel.position.y = 0.25
  boat.add(keel)
  const thwart = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.05, 0.86), boatWood)
  thwart.position.set(0.15, 0.34, 0)
  boat.add(thwart)
  const boatSm = sampleAtZ(samples, -22)
  const boatPos = offsetPos(boatSm, -(SHORE_MARGIN + 3.4))
  const boatBaseY = -0.06
  boat.position.set(boatPos.x, boatBaseY, boatPos.z)
  boat.rotation.y = 0.35
  boat.scale.setScalar(1.4)
  scene.add(boat)

  // ---- lotus leaves near the bank (West Lake summer) ----
  const lotusGeo = new THREE.PlaneGeometry(2.6, 1.56)
  lotusGeo.rotateX(-Math.PI / 2)
  const lotusMat = new THREE.MeshLambertMaterial({
    map: createLotusTexture(),
    alphaTest: 0.4,
    side: THREE.DoubleSide,
  })
  const lotusDefs: [number, number, number, number][] = [
    [-2.6, -11.2, 1.25, 0.4],
    [-3.8, -12.4, 1.55, 2.1],
    [-4.9, -13.6, 1.3, 4.0],
    [-6.2, -15.2, 1.6, 1.2],
    [-3.4, -16.2, 1.1, 5.2],
    [-6.8, -17.8, 1.45, 3.1],
    [-5.4, -19.6, 1.35, 0.9],
    [-8.0, -21.4, 1.5, 2.6],
    [-7.0, -24.2, 1.25, 5.8],
    [-9.6, -26.6, 1.45, 0.2],
    [-8.4, -30.2, 1.25, 3.7],
  ]
  for (const [lx, lz, ls, lr] of lotusDefs) {
    const m = new THREE.Mesh(lotusGeo, lotusMat)
    m.position.set(lx, -0.095, lz)
    m.rotation.y = lr
    m.scale.setScalar(ls)
    scene.add(m)
  }

  // ---- dirt patch in the foreground ----
  const dirt = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 1.7),
    new THREE.MeshLambertMaterial({
      map: createDirtPatchTexture(),
      transparent: true,
      depthWrite: false,
    }),
  )
  dirt.rotation.x = -Math.PI / 2
  dirt.rotation.z = 0.3
  dirt.position.set(3.8, 0.016, 9.0)
  dirt.receiveShadow = true
  scene.add(dirt)

  // ---- grass tufts ----
  const tuftGeo = new THREE.PlaneGeometry(0.55, 0.4)
  tuftGeo.translate(0, 0.2, 0)
  const tuftMat = new THREE.MeshLambertMaterial({
    map: createTuftTexture(),
    alphaTest: 0.4,
    side: THREE.DoubleSide,
  })
  const trng = mulberry32(901)
  const tuftTransforms: { x: number; z: number; rot: number; sc: number }[] = []
  const addTuft = (x: number, z: number) => {
    tuftTransforms.push({ x, z, rot: trng() * Math.PI, sc: range(trng, 0.7, 1.5) })
  }
  let placed = 0
  let guard = 0
  while (placed < 90 && guard < 700) {
    guard++
    const x = range(trng, -16, 16)
    const z = range(trng, 0.2, 18)
    if (Math.abs(x - roadXAtZ(z)) < 4.4) continue
    addTuft(x, z)
    placed++
  }
  for (let i = 0; i < 90; i++) {
    const z = -11 - trng() * 110
    const sm = sampleAtZ(samples, z)
    const side = trng() < 0.5 ? -1 : 1
    const lateral = side * (ROAD_HALF + 1.0 + trng() * 2.2)
    const pos = offsetPos(sm, lateral)
    if (side < 0 && pos.x < shoreXAtZ(pos.z) + 0.5) continue
    addTuft(pos.x, pos.z)
  }
  const tuftMesh = new THREE.InstancedMesh(tuftGeo, tuftMat, tuftTransforms.length)
  const tuftMat4 = new THREE.Matrix4()
  const tuftQuat = new THREE.Quaternion()
  const tuftPos = new THREE.Vector3()
  const tuftScale = new THREE.Vector3()
  const yAxis = new THREE.Vector3(0, 1, 0)
  tuftTransforms.forEach((t, i) => {
    tuftPos.set(t.x, 0, t.z)
    tuftQuat.setFromAxisAngle(yAxis, t.rot)
    tuftScale.setScalar(t.sc)
    tuftMat4.compose(tuftPos, tuftQuat, tuftScale)
    tuftMesh.setMatrixAt(i, tuftMat4)
  })
  tuftMesh.castShadow = true
  tuftMesh.frustumCulled = false
  scene.add(tuftMesh)

  // ---- near willows framing the opening view ----
  const sharedUniforms: FoliageUniforms = {
    uTime: { value: 0 },
    uSunDir: { value: SUN_DIR.clone() },
  }
  const foliage = createFoliageSet(sharedUniforms)
  const barkMat = new THREE.MeshLambertMaterial({ map: createBarkTexture() })
  const treeMats = {
    bark: barkMat,
    whitewash: new THREE.MeshLambertMaterial({ map: createWhitewashTexture() }),
    pole: new THREE.MeshLambertMaterial({ map: createWoodTexture(), color: 0xc2ab8a }),
  }
  const nearWillows = [
    { x: -2.8, z: 0.5, scale: 1.0, seed: 11, density: 0.9, supports: true, tintBias: 0 },
    { x: -10.6, z: -1.4, scale: 0.85, seed: 23, density: 0.75, supports: true, tintBias: -0.12 },
    { x: 14.8, z: -1.6, scale: 1.0, seed: 37, density: 1.0, tintBias: 0.55 },
    { x: 20.5, z: 2.0, scale: 1.05, seed: 41, density: 0.9, tintBias: 0.55 },
    { x: -23.5, z: 1.2, scale: 1.0, seed: 53, density: 0.8, tintBias: 0 },
  ]
  for (const w of nearWillows) {
    const tree = createWillow(w, treeMats, foliage)
    scene.add(tree.group)
    colliders.push(tree.collider)
  }

  // ---- willows lining the receding road (dreamcore tunnel) ----
  const roadTreeRng = mulberry32(777)
  const addRoadWillow = (z: number, side: -1 | 1, seed: number) => {
    const sm = sampleAtZ(samples, z)
    const pos = offsetPos(sm, side * (ROAD_HALF + 2.35))
    const near = z > -46
    const tree = createWillow(
      {
        x: pos.x,
        z: pos.z,
        scale: range(roadTreeRng, 0.74, 0.9),
        seed,
        density: 0.55,
        supports: side > 0 && z > -60,
        tintBias: side > 0 ? 0.3 : -0.05,
        lod: near ? 'high' : 'low',
      },
      treeMats,
      foliage,
    )
    scene.add(tree.group)
    if (z > -36) colliders.push(tree.collider)
  }
  const leftZs = [-18, -30, -42, -54, -66, -78, -90, -102, -114, -127, -140, -154]
  const rightZs = [-24, -36, -48, -60, -72, -84, -96, -108, -120, -133, -146, -160]
  leftZs.forEach((z, i) => addRoadWillow(z, -1, 500 + i))
  rightZs.forEach((z, i) => addRoadWillow(z, 1, 560 + i))

  // ---- scattered willows on the right meadow ----
  const meadowWillows: [number, number, number][] = [
    [16.5, -15, 0.85],
    [25, -28, 0.9],
    [16.5, -42, 0.8],
    [27, -54, 0.9],
    [18, -70, 0.85],
    [12.5, -88, 0.8],
    [23, -104, 0.85],
    [33, -20, 0.85],
    [38, -40, 0.9],
    [31, -62, 0.8],
    [42, -80, 0.9],
    [30, -100, 0.85],
    [36, -124, 0.9],
    [22, -140, 0.85],
    [10, -152, 0.8],
  ]
  meadowWillows.forEach(([mx, mz, ms], i) => {
    const tree = createWillow(
      { x: mx, z: mz, scale: ms, seed: 620 + i, density: 0.5, tintBias: 0.45, lod: 'low' },
      treeMats,
      foliage,
    )
    scene.add(tree.group)
  })

  foliage.finalize(scene)

  // ---- small round trees along the banks ----
  const smallTreeDefs: [number, number, number, number][] = [
    [-28, -1, 0.95, 301],
    [-44, -1, 0.85, 302],
    [-58, -1, 0.8, 303],
    [-76, -1, 0.9, 304],
    [-100, -1, 0.8, 305],
    [-40, 1, 0.8, 306],
    [-70, 1, 0.85, 307],
    [-92, 1, 0.8, 308],
    [-116, 1, 0.85, 309],
  ]
  for (const [z, side, sc, seed] of smallTreeDefs) {
    const sm = sampleAtZ(samples, z)
    const pos = offsetPos(sm, side * (ROAD_HALF + 2.7))
    const t = createSmallTree(pos.x, pos.z, sc, seed, barkMat)
    scene.add(t.group)
    if (z > -40) colliders.push(t.collider)
  }

  // ---- sun glow, vanishing-point haze, drifting light motes ----
  const glowTex = createGlowTexture()
  const addGlow = (
    x: number,
    y: number,
    z: number,
    scale: number,
    opacity: number,
    color: number,
    depthTest: boolean,
  ) => {
    const mat = new THREE.SpriteMaterial({
      map: glowTex,
      color,
      blending: THREE.AdditiveBlending,
      depthTest,
      depthWrite: false,
      transparent: true,
      opacity,
      fog: false,
    })
    const sp = new THREE.Sprite(mat)
    sp.scale.setScalar(scale)
    sp.position.set(x, y, z)
    sp.renderOrder = 40
    scene.add(sp)
  }
  const sunPos = SUN_DIR.clone().multiplyScalar(300)
  addGlow(sunPos.x, sunPos.y, sunPos.z, 170, 0.5, 0xffedb0, false)
  addGlow(sunPos.x, sunPos.y, sunPos.z, 55, 0.95, 0xffedb0, false)
  addGlow(roadXAtZ(-150), 11, -150, 90, 0.3, 0xfff7e0, true)

  const motes: { sprite: THREE.Sprite; base: THREE.Vector3; ph: number }[] = []
  const mrng = mulberry32(4242)
  for (let i = 0; i < 28; i++) {
    const z = -3 - mrng() * 62
    const x = roadXAtZ(z) + range(mrng, -13, 13)
    if (z < SHORE_Z && x < shoreXAtZ(z) + 0.8) continue
    const y = 0.7 + mrng() * 5.2
    const mat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xfff7cf,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: range(mrng, 0.3, 0.65),
      depthWrite: false,
      fog: false,
    })
    const sp = new THREE.Sprite(mat)
    sp.position.set(x, y, z)
    sp.scale.setScalar(range(mrng, 0.09, 0.22))
    scene.add(sp)
    motes.push({ sprite: sp, base: new THREE.Vector3(x, y, z), ph: mrng() * Math.PI * 2 })
  }

  return {
    colliders,
    leftBoundary: (z: number) => (z < SHORE_Z ? shoreXAtZ(z) + 0.55 : -23.5),
    update(elapsed: number) {
      sharedUniforms.uTime.value = elapsed
      waterUniforms.uTime.value = elapsed
      boat.position.y = boatBaseY + Math.sin(elapsed * 1.1) * 0.035
      boat.rotation.z = Math.sin(elapsed * 0.8) * 0.025
      boat.rotation.x = Math.sin(elapsed * 0.6 + 1) * 0.015
      for (const c of clouds) {
        let x = c.baseX + elapsed * c.speed
        x = (((x + 280) % 560) + 560) % 560 - 280
        c.mesh.position.x = x
      }
      for (const m of motes) {
        m.sprite.position.set(
          m.base.x + Math.sin(elapsed * 0.45 + m.ph) * 1.1,
          m.base.y + Math.sin(elapsed * 0.7 + m.ph * 1.7) * 0.55,
          m.base.z + Math.cos(elapsed * 0.35 + m.ph) * 0.8,
        )
      }
    },
  }
}
