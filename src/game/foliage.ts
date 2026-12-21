import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { mulberry32, range } from './rng'
import { createLeafStrandTexture } from './pixel'

interface StrandBucket {
  positions: number[]
  normals: number[]
  uvs: number[]
  indices: number[]
  sway: number[]
  phase: number[]
  count: number
}

export interface FoliageEntry {
  material: THREE.ShaderMaterial
  depthMaterial: THREE.MeshDepthMaterial
  bucket: StrandBucket
}

export interface FoliageSet {
  sun: FoliageEntry
  mid: FoliageEntry
  shade: FoliageEntry
  finalize(scene: THREE.Scene): void
}

export interface FoliageUniforms {
  uTime: { value: number }
  uSunDir: { value: THREE.Vector3 }
}

const ROWS = 5

function createBucket(): StrandBucket {
  return { positions: [], normals: [], uvs: [], indices: [], sway: [], phase: [], count: 0 }
}

export function addStrand(
  entry: FoliageEntry,
  x: number,
  y: number,
  z: number,
  h: number,
  rotY: number,
  tilt: number,
) {
  const b = entry.bucket
  const w = h * 0.5
  const cy = Math.cos(rotY)
  const sy = Math.sin(rotY)
  const ct = Math.cos(tilt)
  const st = Math.sin(tilt)
  // sway vector per unit (sin * df^2): local X * 0.11 * w + local Z * 0.05, rotated into world
  const swx = ct * cy * 0.11 * w + sy * 0.05
  const swy = st * 0.11 * w
  const swz = -ct * sy * 0.11 * w + cy * 0.05
  const nx = sy
  const ny = 0
  const nz = cy
  const ph = x * 1.1 + z * 0.9 + y * 0.6
  const base = b.count
  for (let j = 0; j <= ROWS; j++) {
    const v = 1 - j / ROWS
    const ly = -j / ROWS * h
    for (let c = 0; c < 2; c++) {
      const lx = (c - 0.5) * w
      const rx = lx * ct - ly * st
      const ry = lx * st + ly * ct
      b.positions.push(x + rx * cy, y + ry, z - rx * sy)
      b.normals.push(nx, ny, nz)
      b.uvs.push(c, v)
      b.sway.push(swx, swy, swz)
      b.phase.push(ph)
      b.count++
    }
  }
  for (let j = 0; j < ROWS; j++) {
    const a = base + j * 2
    b.indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
  }
}

export function createFoliageSet(shared: FoliageUniforms): FoliageSet {
  const make = (
    seed: number,
    tone: 'sun' | 'mid' | 'shade',
    tint: [number, number, number],
  ): FoliageEntry => {
    const tex = createLeafStrandTexture(seed, tone)
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: tex },
        uTime: shared.uTime,
        uSunDir: shared.uSunDir,
        uTint: { value: new THREE.Vector3(...tint) },
        uFogColor: { value: new THREE.Vector3(0.77, 0.89, 0.89) },
        uFogNear: { value: 60 },
        uFogFar: { value: 270 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        attribute vec3 aSway;
        attribute float aPhase;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying float vFogDepth;
        void main() {
          vUv = uv;
          vNormal = normal;
          float df = clamp(1.0 - uv.y, 0.0, 1.0);
          float s = sin(uTime * 1.5 + aPhase) * 0.6 + sin(uTime * 2.6 + aPhase * 1.7 + (uv.y - 1.0) * 1.8) * 0.25;
          vec3 p = position + aSway * (s * df * df);
          vec4 wp = modelMatrix * vec4(p, 1.0);
          vFogDepth = length(wp.xyz - cameraPosition);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform sampler2D uMap;
        uniform vec3 uSunDir;
        uniform vec3 uTint;
        uniform vec3 uFogColor;
        uniform float uFogNear;
        uniform float uFogFar;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying float vFogDepth;
        void main() {
          vec4 tex = texture2D(uMap, vUv);
          if (tex.a < 0.45) discard;
          float facing = abs(dot(normalize(vNormal), normalize(uSunDir)));
          float top = clamp(vUv.y, 0.0, 1.0);
          float light = 0.7 + 0.3 * facing + 0.2 * top;
          vec3 col = tex.rgb * light * uTint;
          float fogF = smoothstep(uFogNear, uFogFar, vFogDepth);
          col = mix(col, uFogColor, fogF);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
      side: THREE.DoubleSide,
    })
    const depthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: tex,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    })
    return { material, depthMaterial, bucket: createBucket() }
  }

  const sun = make(101, 'sun', [1.08, 1.05, 0.9])
  const mid = make(202, 'mid', [0.82, 0.95, 0.8])
  const shade = make(303, 'shade', [0.58, 0.76, 0.56])

  const finalizeEntry = (entry: FoliageEntry, scene: THREE.Scene) => {
    const b = entry.bucket
    if (b.count === 0) return
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(b.positions, 3))
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(b.normals, 3))
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(b.uvs, 2))
    geo.setAttribute('aSway', new THREE.Float32BufferAttribute(b.sway, 3))
    geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(b.phase, 1))
    geo.setIndex(b.indices)
    const mesh = new THREE.Mesh(geo, entry.material)
    mesh.castShadow = true
    mesh.customDepthMaterial = entry.depthMaterial
    scene.add(mesh)
    b.positions = []
    b.normals = []
    b.uvs = []
    b.indices = []
    b.sway = []
    b.phase = []
  }

  return {
    sun,
    mid,
    shade,
    finalize(scene: THREE.Scene) {
      finalizeEntry(sun, scene)
      finalizeEntry(mid, scene)
      finalizeEntry(shade, scene)
    },
  }
}

export interface TreeCollider {
  x: number
  z: number
  r: number
}

export interface WillowMaterials {
  bark: THREE.Material
  whitewash: THREE.Material
  pole: THREE.Material
}

export interface WillowOptions {
  x: number
  z: number
  scale?: number
  seed: number
  density?: number
  supports?: boolean
  tintBias?: number
  lod?: 'high' | 'low'
}

export interface WillowResult {
  group: THREE.Group
  collider: TreeCollider
}

function addPole(
  geos: THREE.BufferGeometry[],
  a: THREE.Vector3,
  b: THREE.Vector3,
  radius: number,
) {
  const dir = b.clone().sub(a)
  const len = dir.length()
  const geo = new THREE.CylinderGeometry(radius * 0.85, radius, len, 6, 1)
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
  geo.applyQuaternion(q)
  geo.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2)
  geos.push(geo)
}

export function createWillow(
  opts: WillowOptions,
  mats: WillowMaterials,
  foliage: FoliageSet,
): WillowResult {
  const s = opts.scale ?? 1
  const density = opts.density ?? 1
  const bias = opts.tintBias ?? 0
  const low = opts.lod === 'low'
  const rng = mulberry32(opts.seed)
  const group = new THREE.Group()
  group.position.set(opts.x, 0, opts.z)
  const tips: THREE.Vector3[] = []
  const whiteGeos: THREE.BufferGeometry[] = []
  const branchGeos: THREE.BufferGeometry[] = []
  const poleGeos: THREE.BufferGeometry[] = []

  const baseH = 1.3 * s
  const baseGeo = new THREE.CylinderGeometry(0.46 * s, 0.58 * s, baseH, 8, 1)
  baseGeo.translate(0, baseH / 2, 0)
  whiteGeos.push(baseGeo)

  const forkY = (3.8 + range(rng, -0.25, 0.25)) * s
  const fork = new THREE.Vector3(range(rng, -0.12, 0.12) * s, forkY, range(rng, -0.12, 0.12) * s)
  const trunkLower = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.6 * s, 0),
    new THREE.Vector3(range(rng, -0.15, 0.15) * s, forkY * 0.3, range(rng, -0.12, 0.12) * s),
    new THREE.Vector3(range(rng, -0.15, 0.15) * s, forkY * 0.55, range(rng, -0.12, 0.12) * s),
  ])
  const trunkUpper = new THREE.CatmullRomCurve3([trunkLower.getPoint(1), fork.clone()])
  for (const [curve, radius] of [
    [trunkLower, 0.46],
    [trunkUpper, 0.36],
  ] as const) {
    branchGeos.push(new THREE.TubeGeometry(curve, 6, radius * s, 8, false))
  }

  const grow = (
    start: THREE.Vector3,
    dir: THREE.Vector3,
    length: number,
    radius: number,
    depth: number,
  ) => {
    const cdir = dir.clone().normalize()
    const mid = start
      .clone()
      .addScaledVector(cdir, length * 0.5)
      .add(
        new THREE.Vector3(range(rng, -0.35, 0.35), range(rng, -0.15, 0.45), range(rng, -0.35, 0.35)).multiplyScalar(s),
      )
    const end = start
      .clone()
      .addScaledVector(cdir, length)
      .add(new THREE.Vector3(0, depth === 0 ? -range(rng, 0.2, 1.1) * s : 0, 0))
    const curve = new THREE.CatmullRomCurve3([start.clone(), mid, end])
    branchGeos.push(new THREE.TubeGeometry(curve, depth === 0 ? 4 : 7, radius, depth === 0 ? 4 : 5, false))
    tips.push(end)
    if (depth > 0) {
      const children = 2 + (rng() < 0.35 ? 1 : 0)
      for (let i = 0; i < children; i++) {
        const origin = curve.getPoint(0.55 + 0.4 * rng())
        const childDir = new THREE.Vector3(
          cdir.x + range(rng, -0.7, 0.7),
          Math.max(0.04, cdir.y * 0.62 + range(rng, -0.25, 0.28)),
          cdir.z + range(rng, -0.7, 0.7),
        ).normalize()
        grow(origin, childDir, length * range(rng, 0.55, 0.72), radius * 0.58, depth - 1)
      }
      const origin2 = curve.getPoint(0.8)
      const contDir = cdir
        .clone()
        .add(new THREE.Vector3(range(rng, -0.2, 0.2), range(rng, -0.1, 0.18), range(rng, -0.2, 0.2)))
        .normalize()
      grow(origin2, contDir, length * range(rng, 0.45, 0.58), radius * 0.5, depth - 1)
    }
  }

  const mainDirs: [number, number, number][] = [
    [-0.82, 0.48, 0.1],
    [-0.5, 0.8, -0.15],
    [-0.1, 0.95, 0.05],
    [0.45, 0.85, -0.1],
    [0.8, 0.52, 0.15],
    [0.22, 0.72, 0.4],
    [-0.35, 0.58, 0.45],
  ]
  for (const [dx, dy, dz] of mainDirs) {
    const dir = new THREE.Vector3(dx, dy, dz).normalize()
    const start = fork.clone().addScaledVector(dir, 0.15 * s)
    grow(start, dir, range(rng, 4.3, 5.5) * s, 0.145 * s, low ? 1 : 2)
  }

  if (opts.supports) {
    const attachY = 3.15 * s
    const poles: [number, number][] = [
      [0.22, 3.7],
      [0.72, 4.1],
      [1.14, 3.3],
      [1.72, 3.5],
    ]
    for (const [k, footR] of poles) {
      const ang = k * Math.PI
      const foot = new THREE.Vector3(Math.cos(ang) * footR * s, 0, Math.sin(ang) * footR * s)
      const head = new THREE.Vector3(Math.cos(ang) * 0.34 * s, attachY, Math.sin(ang) * 0.34 * s)
      addPole(poleGeos, foot, head, 0.05 * s)
    }
    const tie = new THREE.TorusGeometry(0.42 * s, 0.03 * s, 5, 10)
    tie.rotateX(Math.PI / 2)
    tie.translate(0, attachY, 0)
    poleGeos.push(tie)
  }

  const pickEntry = (): FoliageEntry => {
    const r = rng()
    const sunW = 0.42 - bias * 0.35
    const shadeW = 0.2 + bias * 0.35
    if (r < sunW) return foliage.sun
    if (r < sunW + (1 - sunW - shadeW)) return foliage.mid
    return foliage.shade
  }

  const perTip = Math.max(1, Math.round((low ? 1.6 : 2.4) * density))
  for (const tip of tips) {
    const radial = Math.hypot(tip.x, tip.z) / s
    const localMinBottom = (radial > 3.6 ? 2.3 : 2.3 + (3.6 - radial) * 0.55) * s
    for (let i = 0; i < perTip; i++) {
      const tx = tip.x + range(rng, -0.9, 0.9) * s
      const tz = tip.z + range(rng, -0.9, 0.9) * s
      const topY = tip.y + range(rng, -0.4, 0.5) * s
      let h = range(rng, 2.8, 5.2) * s
      if (topY - h < localMinBottom) h = Math.max(1.4 * s, topY - localMinBottom)
      if (h < 1.2 * s) continue
      addStrand(pickEntry(), opts.x + tx, topY, opts.z + tz, h, rng() * Math.PI * 2, range(rng, -0.08, 0.08))
    }
  }

  const backing = Math.round((low ? 9 : 18) * density)
  for (let i = 0; i < backing; i++) {
    const ang = rng() * Math.PI * 2
    const rad = Math.sqrt(rng()) * 4.4 * s
    const topY = forkY + range(rng, 3.4, 5.4) * s
    const r = rng()
    const entry = r < 0.45 ? foliage.shade : r < 0.82 ? foliage.mid : foliage.sun
    addStrand(entry, opts.x + Math.cos(ang) * rad, topY, opts.z + Math.sin(ang) * rad, range(rng, 2.2, 3.4) * s, rng() * Math.PI * 2, range(rng, -0.08, 0.08))
  }

  const addMerged = (geos: THREE.BufferGeometry[], mat: THREE.Material) => {
    if (geos.length === 0) return
    const merged = mergeGeometries(geos, false)
    geos.forEach((g) => g.dispose())
    if (!merged) return
    const mesh = new THREE.Mesh(merged, mat)
    mesh.castShadow = true
    mesh.receiveShadow = true
    group.add(mesh)
  }
  addMerged(whiteGeos, mats.whitewash)
  addMerged(branchGeos, mats.bark)
  addMerged(poleGeos, mats.pole)

  return {
    group,
    collider: { x: opts.x, z: opts.z, r: 0.85 * s },
  }
}

export function createSmallTree(
  x: number,
  z: number,
  scale: number,
  seed: number,
  bark: THREE.Material,
): WillowResult {
  const rng = mulberry32(seed)
  const s = scale
  const group = new THREE.Group()
  group.position.set(x, 0, z)
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07 * s, 0.11 * s, 1.9 * s, 6), bark)
  trunk.position.y = 0.95 * s
  trunk.castShadow = true
  group.add(trunk)
  const greens = [0x5c8a2e, 0x6f9c35, 0x82ad3c, 0x4f7a28].map(
    (c) => new THREE.MeshLambertMaterial({ color: c, flatShading: true }),
  )
  const blobs = [
    [0, 2.5, 0, 0.95],
    [-0.65, 2.25, 0.15, 0.7],
    [0.6, 2.3, -0.1, 0.72],
    [0.1, 2.3, 0.55, 0.62],
    [0.05, 2.95, -0.1, 0.62],
  ]
  blobs.forEach(([bx, by, bz, br], i) => {
    const geo = new THREE.IcosahedronGeometry(br * s, 1)
    const mesh = new THREE.Mesh(geo, greens[i % greens.length])
    mesh.position.set(bx * s + range(rng, -0.1, 0.1), by * s, bz * s + range(rng, -0.1, 0.1))
    mesh.rotation.set(rng() * 3, rng() * 3, rng() * 3)
    mesh.castShadow = true
    group.add(mesh)
  })
  return { group, collider: { x, z, r: 0.35 * s } }
}
