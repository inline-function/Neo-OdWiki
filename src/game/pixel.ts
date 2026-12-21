import * as THREE from 'three'
import { mulberry32, range } from './rng'

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  ctx.imageSmoothingEnabled = false
  return [canvas, ctx]
}

function toTexture(
  canvas: HTMLCanvasElement,
  opts: { repeat?: boolean; smooth?: boolean } = {},
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.magFilter = THREE.NearestFilter
  if (opts.smooth === false) {
    tex.minFilter = THREE.NearestFilter
    tex.generateMipmaps = false
  } else {
    tex.minFilter = THREE.LinearMipmapLinearFilter
    tex.generateMipmaps = true
  }
  if (opts.repeat) {
    tex.wrapS = THREE.RepeatWrapping
    tex.wrapT = THREE.RepeatWrapping
  }
  return tex
}

function noiseFill(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  colors: readonly string[],
  seed: number,
) {
  const rng = mulberry32(seed)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      ctx.fillStyle = colors[Math.floor(rng() * colors.length)]
      ctx.fillRect(x, y, 1, 1)
    }
  }
}

export function createGrassTexture(): THREE.CanvasTexture {
  const S = 64
  const [canvas, ctx] = makeCanvas(S, S)
  const rng = mulberry32(7)
  noiseFill(ctx, S, S, ['#69982f', '#74a434', '#7fae39', '#8bbc40', '#96c647'], 7)
  const dark = ['#557f28', '#4b7323', '#436a20']
  const bright = ['#b3db55', '#c8e862', '#dcf270']
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(rng() * S)
    const y = Math.floor(rng() * S)
    ctx.fillStyle = dark[Math.floor(rng() * dark.length)]
    ctx.fillRect(x, y, 2 + Math.floor(rng() * 4), 1 + Math.floor(rng() * 2))
  }
  for (let i = 0; i < 110; i++) {
    const x = Math.floor(rng() * S)
    const y = Math.floor(rng() * S)
    ctx.fillStyle = bright[Math.floor(rng() * bright.length)]
    ctx.fillRect(x, y, 1, 1 + Math.floor(rng() * 3))
  }
  return toTexture(canvas, { repeat: true })
}

export function createRoadTexture(): THREE.CanvasTexture {
  const W = 64
  const H = 32
  const [canvas, ctx] = makeCanvas(W, H)
  const rng = mulberry32(19)
  noiseFill(ctx, W, H, ['#707981', '#77808a', '#69727a', '#808a93', '#636c74'], 19)
  // worn lighter band down the middle
  for (let x = 0; x < W; x++) {
    for (let y = 12; y < 19; y++) {
      if (rng() < 0.45) {
        ctx.fillStyle = rng() < 0.5 ? '#808a93' : '#76808a'
        ctx.fillRect(x, y, 1, 1)
      }
    }
  }
  // dark edges
  for (let x = 0; x < W; x++) {
    for (let y = 0; y < 3; y++) {
      if (rng() < 0.6) {
        ctx.fillStyle = '#4f5860'
        ctx.fillRect(x, y, 1, 1)
        ctx.fillRect(x, H - 1 - y, 1, 1)
      }
    }
  }
  // scuffs
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = rng() < 0.5 ? '#8b949c' : '#515a62'
    ctx.fillRect(Math.floor(rng() * W), Math.floor(rng() * H), 2 + Math.floor(rng() * 5), 1)
  }
  return toTexture(canvas, { repeat: true })
}

export function createBarkTexture(): THREE.CanvasTexture {
  const W = 32
  const H = 64
  const [canvas, ctx] = makeCanvas(W, H)
  const rng = mulberry32(31)
  const cols = ['#4a3626', '#3a2b1d', '#57412c', '#2f2218', '#513c29']
  for (let x = 0; x < W; x++) {
    let col = cols[Math.floor(rng() * cols.length)]
    for (let y = 0; y < H; y++) {
      if (rng() < 0.16) col = cols[Math.floor(rng() * cols.length)]
      ctx.fillStyle = col
      ctx.fillRect(x, y, 1, 1)
    }
  }
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = rng() < 0.6 ? '#5a432c' : '#1c130c'
    ctx.fillRect(Math.floor(rng() * W), Math.floor(rng() * H), 1, 2 + Math.floor(rng() * 6))
  }
  return toTexture(canvas, { repeat: true })
}

export function createWhitewashTexture(): THREE.CanvasTexture {
  const S = 32
  const [canvas, ctx] = makeCanvas(S, S)
  const rng = mulberry32(43)
  noiseFill(ctx, S, S, ['#cbc7b4', '#bdb9a6', '#d3cfbc', '#b1ad9a'], 43)
  for (let x = 0; x < S; x++) {
    for (let y = 0; y < S; y++) {
      if (y > S * 0.68 && rng() < 0.3) {
        ctx.fillStyle = rng() < 0.5 ? '#a7b08c' : '#93a07c'
        ctx.fillRect(x, y, 1, 1)
      }
      if (rng() < 0.08) {
        ctx.fillStyle = '#a9a694'
        ctx.fillRect(x, y, 1, 2 + Math.floor(rng() * 4))
      }
    }
  }
  return toTexture(canvas, { repeat: true })
}

export function createWoodTexture(): THREE.CanvasTexture {
  const W = 16
  const H = 32
  const [canvas, ctx] = makeCanvas(W, H)
  const rng = mulberry32(57)
  const cols = ['#5a4630', '#4c3a26', '#6b5438', '#3f2f1e', '#75603f']
  for (let x = 0; x < W; x++) {
    let col = cols[Math.floor(rng() * cols.length)]
    for (let y = 0; y < H; y++) {
      if (rng() < 0.2) col = cols[Math.floor(rng() * cols.length)]
      ctx.fillStyle = col
      ctx.fillRect(x, y, 1, 1)
    }
  }
  return toTexture(canvas, { repeat: true })
}

export function createConcreteTexture(): THREE.CanvasTexture {
  const S = 32
  const [canvas, ctx] = makeCanvas(S, S)
  noiseFill(ctx, S, S, ['#aaa79a', '#9d9a8d', '#b6b3a4', '#918e82'], 61)
  const rng = mulberry32(67)
  for (let i = 0; i < 22; i++) {
    ctx.fillStyle = rng() < 0.5 ? '#c3c0b1' : '#868378'
    ctx.fillRect(Math.floor(rng() * S), Math.floor(rng() * S), 1 + Math.floor(rng() * 2), 1)
  }
  return toTexture(canvas, { repeat: true })
}

export function createLeafStrandTexture(
  seed: number,
  tone: 'sun' | 'mid' | 'shade',
): THREE.CanvasTexture {
  const W = 48
  const H = 96
  const [canvas, ctx] = makeCanvas(W, H)
  const rng = mulberry32(seed)
  const palettes: Record<string, string[]> = {
    sun: ['#e6f370', '#d3eb5c', '#b9de4a', '#a0cc3e', '#8cba36'],
    mid: ['#a3d044', '#8bbc39', '#74a52f', '#5f9028', '#c0e153'],
    shade: ['#54822a', '#466f22', '#3a611c', '#2f5317', '#6b9a30'],
  }
  const pal = palettes[tone]
  const stem = tone === 'shade' ? '#2c4a14' : '#587c26'
  const strands = 6 + Math.floor(rng() * 3)
  for (let s = 0; s < strands; s++) {
    const x0 = 2 + rng() * (W - 4)
    const len = H * (0.66 + rng() * 0.34)
    const amp = 1.2 + rng() * 2.6
    const freq = 0.05 + rng() * 0.04
    const phase = rng() * Math.PI * 2
    for (let y = 0; y < len; y++) {
      const x = Math.round(x0 + Math.sin(y * freq + phase) * amp + Math.sin(y * 0.02 + phase * 2) * 1.5)
      if (y % 2 === 0) {
        ctx.fillStyle = stem
        ctx.fillRect(x, y, 1, 1)
      }
      if (y % 2 === 0 && rng() < 0.86) {
        const side = Math.floor(y / 2 + s) % 2 === 0 ? 1 : -1
        const lx = x + (side > 0 ? 1 : -2)
        const shadeIdx = Math.min(
          pal.length - 1,
          Math.floor(rng() * pal.length * (0.5 + 0.5 * (y / len))),
        )
        ctx.fillStyle = pal[shadeIdx]
        ctx.fillRect(lx, y, 2, 2)
        if (rng() < 0.45) ctx.fillRect(lx + side, y + 1, 1, 2)
        if (rng() < 0.2) {
          ctx.fillStyle = pal[0]
          ctx.fillRect(lx, y, 2, 1)
        }
      }
    }
    const ys = Math.max(0, Math.floor(len) - 3)
    ctx.fillStyle = pal[0]
    ctx.fillRect(Math.round(x0), ys, 2, 3)
  }
  return toTexture(canvas, { smooth: false })
}

export function createTuftTexture(): THREE.CanvasTexture {
  const W = 16
  const H = 16
  const [canvas, ctx] = makeCanvas(W, H)
  const rng = mulberry32(71)
  const cols = ['#c6e458', '#a8d24a', '#8abb3c', '#74a430']
  for (let b = 0; b < 7; b++) {
    const x0 = 2 + Math.floor(rng() * (W - 4))
    const height = 6 + Math.floor(rng() * 8)
    const lean = (rng() - 0.5) * 4
    for (let i = 0; i < height; i++) {
      const t = i / height
      const x = Math.round(x0 + lean * t * t)
      ctx.fillStyle = cols[Math.min(cols.length - 1, Math.floor(rng() * cols.length))]
      ctx.fillRect(x, H - 1 - i, 1, 1)
    }
  }
  return toTexture(canvas, { smooth: false })
}

export function createDirtPatchTexture(): THREE.CanvasTexture {
  const W = 96
  const H = 44
  const [canvas, ctx] = makeCanvas(W, H)
  const rng = mulberry32(83)
  const browns = ['#94804c', '#a08a54', '#85713f', '#a9945e', '#75633a']
  const greens = ['#6b8a36', '#5b792d']
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const nx = (x - W / 2) / (W * 0.46)
      const ny = (y - H / 2) / (H * 0.38)
      const d = nx * nx + ny * ny + (rng() - 0.5) * 0.55
      if (d < 0.86) {
        ctx.fillStyle = browns[Math.floor(rng() * browns.length)]
        ctx.fillRect(x, y, 1, 1)
      } else if (d < 1.02 && (x + y) % 2 === 0) {
        ctx.fillStyle = rng() < 0.4 ? greens[Math.floor(rng() * greens.length)] : browns[0]
        ctx.fillRect(x, y, 1, 1)
      }
    }
  }
  return toTexture(canvas, { smooth: false })
}

export function createHillsTexture(): THREE.CanvasTexture {
  const W = 512
  const H = 96
  const [canvas, ctx] = makeCanvas(W, H)
  const drawRidge = (
    seed: number,
    baseH: number,
    amp: number,
    step: number,
    color: string,
  ) => {
    const rng = mulberry32(seed)
    const p1 = rng() * 10
    const p2 = rng() * 10
    const p3 = rng() * 10
    const f1 = 0.011 + rng() * 0.005
    const f2 = 0.028 + rng() * 0.012
    const f3 = 0.06 + rng() * 0.03
    ctx.fillStyle = color
    for (let x = 0; x < W; x += step) {
      const raw =
        baseH +
        amp *
          (0.42 * Math.abs(Math.sin(x * f1 + p1)) + 0.34 * Math.sin(x * f2 + p2) + 0.2 * Math.sin(x * f3 + p3) + 0.24)
      const hq = Math.max(2, Math.round(raw / step) * step)
      ctx.fillRect(x, H - hq, step, hq)
    }
  }
  drawRidge(31, 14, 14, 2, '#c3dbe6')
  drawRidge(17, 10, 11, 2, '#aed0de')
  drawRidge(9, 7, 8, 2, '#99c1d2')
  const rng = mulberry32(97)
  for (let x = 0; x < W; x += 2) {
    const top = 91 + Math.floor(rng() * 2)
    ctx.fillStyle = rng() < 0.5 ? '#8fb5a5' : '#84ab9c'
    ctx.fillRect(x, top, 2, H - top)
  }
  return toTexture(canvas, { smooth: false })
}

export function createGlowTexture(): THREE.CanvasTexture {
  const S = 96
  const [canvas, ctx] = makeCanvas(S, S)
  const img = ctx.createImageData(S, S)
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const dx = (x + 0.5) / S - 0.5
      const dy = (y + 0.5) / S - 0.5
      const d = Math.sqrt(dx * dx + dy * dy) * 2
      let a = Math.max(0, 1 - d)
      a = Math.pow(a, 2.6)
      a = Math.round(a * 6) / 6
      const i = (y * S + x) * 4
      img.data[i] = 255
      img.data[i + 1] = Math.round(238 + 17 * Math.min(1, a * 1.4))
      img.data[i + 2] = Math.round(170 + 70 * a)
      img.data[i + 3] = Math.round(255 * a)
    }
  }
  ctx.putImageData(img, 0, 0)
  return toTexture(canvas, { smooth: false })
}

export function createCloudTexture(seed: number): THREE.CanvasTexture {
  const W = 128
  const H = 48
  const [canvas, ctx] = makeCanvas(W, H)
  const rng = mulberry32(seed)
  const blobs: { x: number; y: number; r: number }[] = []
  const n = 9 + Math.floor(rng() * 4)
  for (let i = 0; i < n; i++) {
    const bx = W * (0.14 + 0.72 * (i / (n - 1))) + range(rng, -5, 5)
    const br = 8 + Math.sin((i / (n - 1)) * Math.PI) * 13 + range(rng, -2, 3)
    const by = H - 8 - br * 0.55 - range(rng, 0, 4)
    blobs.push({ x: bx, y: by, r: br })
  }
  for (let y = 0; y < H - 4; y++) {
    for (let x = 0; x < W; x++) {
      let inside = false
      let low = -10
      for (const b of blobs) {
        const dx = (x - b.x) / (b.r * 1.25)
        const dy = (y - b.y) / b.r
        if (dx * dx + dy * dy <= 1) {
          inside = true
          low = Math.max(low, dy)
        }
      }
      if (!inside) continue
      let col: string
      if (low > 0.45 || y > H - 10) col = rng() < 0.5 ? '#d3e5ee' : '#c1d8e5'
      else if (low > 0.1) col = rng() < 0.5 ? '#eef6fa' : '#e1eef4'
      else col = rng() < 0.6 ? '#ffffff' : '#f6fbfd'
      ctx.fillStyle = col
      ctx.fillRect(x, y, 1, 1)
    }
  }
  return toTexture(canvas, { smooth: false })
}

export function createLotusTexture(): THREE.CanvasTexture {
  const W = 40
  const H = 24
  const [canvas, ctx] = makeCanvas(W, H)
  const rng = mulberry32(113)
  const pads: [number, number, number][] = [
    [9, 15, 5],
    [19, 10, 4],
    [27, 16, 6],
    [14, 20, 3.5],
    [33, 9, 3],
  ]
  const greens = ['#3f8a45', '#57a352', '#74b85c', '#2f7a3f', '#8fc76a']
  for (const [cx, cy, r] of pads) {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const dx = (x - cx) / (r * 1.35)
        const dy = (y - cy) / r
        const d = dx * dx + dy * dy
        if (d > 1) continue
        if (dx > 0.1 && Math.abs(dy) < 0.3 * (1 - dx)) continue
        const lit = dx + dy < -0.2
        ctx.fillStyle = d > 0.72 ? greens[3] : lit ? greens[4] : greens[Math.floor(rng() * 3)]
        ctx.fillRect(x, y, 1, 1)
      }
    }
  }
  const flower: [number, number, string][] = [
    [26, 5, '#ffe6f0'],
    [28, 5, '#f492bd'],
    [26, 7, '#f492bd'],
    [28, 7, '#ffd7e6'],
    [30, 6, '#e97aa9'],
  ]
  for (const [x, y, c] of flower) {
    ctx.fillStyle = c
    ctx.fillRect(x, y, 2, 2)
  }
  return toTexture(canvas, { smooth: false })
}

export function createPostMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { tDiffuse: { value: null } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D tDiffuse;
      varying vec2 vUv;

      float bayer2(vec2 a) {
        a = floor(a);
        return fract(dot(a, vec2(0.5, a.y * 0.75)));
      }
      float bayer4(vec2 a) {
        return bayer2(0.5 * a) * 0.25 + bayer2(a);
      }

      void main() {
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        c = pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(l), c, 1.2);
        c = (c - 0.5) * 1.07 + 0.5;
        c = clamp(c, 0.0, 1.0);
        float d = bayer4(gl_FragCoord.xy) - 0.47;
        float levels = 26.0;
        c = floor(c * levels + d + 0.5) / levels;
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false,
  })
}
