import * as THREE from 'three'
import { FirstPersonControls } from './controls'
import { createPostMaterial } from './pixel'
import { buildWorld, type WorldHandle } from './world'

export interface EngineCallbacks {
  onLockChange?: (locked: boolean) => void
}

const BASE_HEIGHT = 360

declare global {
  interface Window {
    __odw?: {
      setPose: (x: number, y: number, z: number, yaw: number, pitch: number) => void
      getPose: () => { x: number; y: number; z: number; yaw: number; pitch: number }
      lock: () => void
      unlock: () => void
    }
  }
}

export class GameEngine {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera: THREE.PerspectiveCamera
  private rt: THREE.WebGLRenderTarget
  private postScene = new THREE.Scene()
  private postCamera: THREE.OrthographicCamera
  private controls: FirstPersonControls
  private world: WorldHandle
  private raf = 0
  private last = performance.now()
  private resizeObserver: ResizeObserver
  private disposed = false
  private readonly container: HTMLElement

  constructor(container: HTMLElement, canvas: HTMLCanvasElement, callbacks: EngineCallbacks = {}) {
    this.container = container
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
    })
    this.renderer.setPixelRatio(1)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.BasicShadowMap

    this.camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.08, 1200)

    this.rt = new THREE.WebGLRenderTarget(640, BASE_HEIGHT, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      type: THREE.HalfFloatType,
      depthBuffer: true,
    })
    const postMaterial = createPostMaterial()
    postMaterial.uniforms.tDiffuse.value = this.rt.texture
    const postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMaterial)
    postQuad.frustumCulled = false
    this.postScene.add(postQuad)
    this.postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    this.world = buildWorld(this.scene)
    const initialPose = { x: 2.4, y: 1.7, z: 13.8, yaw: -0.04, pitch: 0.11 }
    const poseParam = new URLSearchParams(window.location.search).get('pose')
    if (poseParam) {
      const nums = poseParam.split(',').map(Number)
      if (nums.length === 5 && nums.every(Number.isFinite)) {
        initialPose.x = nums[0]
        initialPose.y = nums[1]
        initialPose.z = nums[2]
        initialPose.yaw = nums[3]
        initialPose.pitch = nums[4]
      }
    }
    this.controls = new FirstPersonControls(this.camera, canvas, {
      bounds: { minX: -23.5, maxX: 27, minZ: -34, maxZ: 19.5 },
      colliders: this.world.colliders,
      leftBoundary: this.world.leftBoundary,
      initial: initialPose,
      onLockChange: callbacks.onLockChange,
    })

    this.resizeObserver = new ResizeObserver(() => this.resize())
    this.resizeObserver.observe(container)
    this.resize()

    window.__odw = {
      setPose: (x, y, z, yaw, pitch) => this.controls.setPose(x, y, z, yaw, pitch),
      getPose: () => this.controls.getPose(),
      lock: () => this.controls.lock(),
      unlock: () => this.controls.unlock(),
    }

    this.loop()
  }

  private resize() {
    const vw = Math.max(1, this.container.clientWidth)
    const vh = Math.max(1, this.container.clientHeight)
    const pixelSize = Math.max(2, Math.floor(vh / 320))
    const H = Math.ceil(vh / pixelSize)
    const W = Math.ceil(vw / pixelSize)
    this.rt.setSize(W, H)
    this.renderer.setSize(W, H, false)
    this.camera.aspect = vw / vh
    this.camera.updateProjectionMatrix()
    const canvas = this.renderer.domElement
    canvas.style.width = `${W * pixelSize}px`
    canvas.style.height = `${H * pixelSize}px`
  }

  private loop = () => {
    if (this.disposed) return
    this.raf = requestAnimationFrame(this.loop)
    const now = performance.now()
    const dt = Math.min(0.05, (now - this.last) / 1000)
    this.last = now
    this.controls.update(dt)
    this.world.update(now / 1000)
    this.renderer.setRenderTarget(this.rt)
    this.renderer.render(this.scene, this.camera)
    this.renderer.setRenderTarget(null)
    this.renderer.render(this.postScene, this.postCamera)
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    cancelAnimationFrame(this.raf)
    this.resizeObserver.disconnect()
    this.controls.dispose()
    const disposeMaterial = (mat: THREE.Material) => {
      const withMap = mat as THREE.Material & {
        map?: THREE.Texture | null
        uniforms?: Record<string, { value: unknown }>
        customDepthMaterial?: THREE.Material
      }
      if (withMap.map) withMap.map.dispose()
      if (withMap.uniforms) {
        for (const key of Object.keys(withMap.uniforms)) {
          const v = withMap.uniforms[key]?.value as { isTexture?: boolean; dispose?: () => void } | undefined
          if (v && v.isTexture && typeof v.dispose === 'function') v.dispose()
        }
      }
      mat.dispose()
    }
    this.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (mesh.geometry) mesh.geometry.dispose()
      const mat = mesh.material as THREE.Material | THREE.Material[] | undefined
      if (Array.isArray(mat)) mat.forEach(disposeMaterial)
      else if (mat) disposeMaterial(mat)
      const depthMat = (mesh as THREE.Mesh & { customDepthMaterial?: THREE.Material }).customDepthMaterial
      if (depthMat) disposeMaterial(depthMat)
    })
    this.renderer.dispose()
    delete window.__odw
  }
}
