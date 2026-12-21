import * as THREE from 'three'
import type { TreeCollider } from './foliage'

export interface ControlsOptions {
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number }
  colliders: TreeCollider[]
  leftBoundary?: (z: number) => number
  initial: { x: number; y: number; z: number; yaw: number; pitch: number }
  onLockChange?: (locked: boolean) => void
}

export interface Pose {
  x: number
  y: number
  z: number
  yaw: number
  pitch: number
}

const MOVE_KEYS = new Set([
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ShiftLeft',
  'ShiftRight',
])

export class FirstPersonControls {
  yaw: number
  pitch: number
  readonly position = new THREE.Vector3()
  private keys = new Set<string>()
  private velocity = new THREE.Vector3()
  private locked = false
  private bobPhase = 0
  private dragActive = false
  private dragMoved = 0
  private dragX = 0
  private dragY = 0
  private readonly camera: THREE.PerspectiveCamera
  private readonly canvas: HTMLCanvasElement
  private readonly opts: ControlsOptions

  constructor(camera: THREE.PerspectiveCamera, canvas: HTMLCanvasElement, opts: ControlsOptions) {
    this.camera = camera
    this.canvas = canvas
    this.opts = opts
    this.position.set(opts.initial.x, opts.initial.y, opts.initial.z)
    this.yaw = opts.initial.yaw
    this.pitch = opts.initial.pitch
    this.camera.rotation.order = 'YXZ'
    this.applyCamera()

    canvas.addEventListener('click', this.onCanvasClick)
    canvas.addEventListener('pointerdown', this.onPointerDown)
    window.addEventListener('pointermove', this.onPointerMove)
    window.addEventListener('pointerup', this.onPointerUp)
    document.addEventListener('pointerlockchange', this.onLockChange)
    document.addEventListener('mousemove', this.onMouseMove)
    window.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('keyup', this.onKeyUp)
    window.addEventListener('blur', this.onBlur)
  }

  private applyCamera() {
    this.camera.position.set(this.position.x, this.position.y, this.position.z)
    this.camera.rotation.set(this.pitch, this.yaw, 0)
  }

  private onCanvasClick = () => {
    if (this.locked || this.dragMoved > 6) {
      this.dragMoved = 0
      return
    }
    try {
      const result = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined
      if (result && typeof result.catch === 'function') result.catch(() => undefined)
    } catch {
      // pointer lock can be rejected right after exiting; ignore
    }
  }

  private onPointerDown = (e: PointerEvent) => {
    if (this.locked) return
    this.dragActive = true
    this.dragMoved = 0
    this.dragX = e.clientX
    this.dragY = e.clientY
  }

  private onPointerMove = (e: PointerEvent) => {
    if (this.locked || !this.dragActive) return
    const dx = e.clientX - this.dragX
    const dy = e.clientY - this.dragY
    this.dragX = e.clientX
    this.dragY = e.clientY
    this.dragMoved += Math.abs(dx) + Math.abs(dy)
    if (this.dragMoved <= 6) return
    this.yaw -= dx * 0.0042
    this.pitch -= dy * 0.0042
    this.pitch = Math.max(-1.15, Math.min(1.25, this.pitch))
  }

  private onPointerUp = () => {
    this.dragActive = false
  }

  private onLockChange = () => {
    this.locked = document.pointerLockElement === this.canvas
    if (!this.locked) this.keys.clear()
    this.opts.onLockChange?.(this.locked)
  }

  private onMouseMove = (e: MouseEvent) => {
    if (!this.locked) return
    this.yaw -= e.movementX * 0.0022
    this.pitch -= e.movementY * 0.0022
    this.pitch = Math.max(-1.15, Math.min(1.25, this.pitch))
  }

  private onKeyDown = (e: KeyboardEvent) => {
    if (!MOVE_KEYS.has(e.code)) return
    if (this.locked) e.preventDefault()
    this.keys.add(e.code)
  }

  private onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code)
  }

  private onBlur = () => {
    this.keys.clear()
  }

  update(dt: number) {
    const forwardInput =
      (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) -
      (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0)
    const strafeInput =
      (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) -
      (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0)
    const speed = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') ? 7.0 : 4.2
    const sin = Math.sin(this.yaw)
    const cos = Math.cos(this.yaw)
    let dx = -sin * forwardInput + cos * strafeInput
    let dz = -cos * forwardInput - sin * strafeInput
    const len = Math.hypot(dx, dz)
    if (len > 0) {
      dx /= len
      dz /= len
    }
    const accel = 1 - Math.exp(-dt * 10)
    this.velocity.x += (dx * speed - this.velocity.x) * accel
    this.velocity.z += (dz * speed - this.velocity.z) * accel

    let nx = this.position.x + this.velocity.x * dt
    let nz = this.position.z + this.velocity.z * dt
    const b = this.opts.bounds
    nz = Math.min(b.maxZ, Math.max(b.minZ, nz))
    nx = Math.min(b.maxX, Math.max(b.minX, nx))
    if (this.opts.leftBoundary) nx = Math.max(nx, this.opts.leftBoundary(nz))
    for (const c of this.opts.colliders) {
      const ddx = nx - c.x
      const ddz = nz - c.z
      const d = Math.hypot(ddx, ddz)
      const minD = c.r + 0.35
      if (d < minD && d > 1e-4) {
        nx = c.x + (ddx / d) * minD
        nz = c.z + (ddz / d) * minD
      }
    }
    this.position.x = nx
    this.position.z = nz

    const speedNow = Math.hypot(this.velocity.x, this.velocity.z)
    if (speedNow > 0.4) this.bobPhase += dt * (4.5 + speedNow * 0.9)
    const bob = Math.sin(this.bobPhase) * Math.min(0.03, speedNow * 0.006)
    this.camera.position.set(this.position.x, this.position.y + bob, this.position.z)
    this.camera.rotation.set(this.pitch, this.yaw, 0)
  }

  setPose(x: number, y: number, z: number, yaw: number, pitch: number) {
    this.position.set(x, y, z)
    this.yaw = yaw
    this.pitch = pitch
    this.velocity.set(0, 0, 0)
    this.applyCamera()
  }

  getPose(): Pose {
    return {
      x: this.position.x,
      y: this.position.y,
      z: this.position.z,
      yaw: this.yaw,
      pitch: this.pitch,
    }
  }

  lock() {
    this.onCanvasClick()
  }

  unlock() {
    if (document.pointerLockElement === this.canvas) document.exitPointerLock()
  }

  dispose() {
    this.canvas.removeEventListener('click', this.onCanvasClick)
    this.canvas.removeEventListener('pointerdown', this.onPointerDown)
    window.removeEventListener('pointermove', this.onPointerMove)
    window.removeEventListener('pointerup', this.onPointerUp)
    document.removeEventListener('pointerlockchange', this.onLockChange)
    document.removeEventListener('mousemove', this.onMouseMove)
    window.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('keyup', this.onKeyUp)
    window.removeEventListener('blur', this.onBlur)
    this.unlock()
  }
}
