import { useEffect, useRef } from 'react'
import { reduced } from '../motion'

const frag = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;

vec3 sun = vec3(1.0, 0.69, 0.29);
vec3 flame = vec3(1.0, 0.35, 0.16);
vec3 rose = vec3(1.0, 0.18, 0.33);
vec3 wine = vec3(0.54, 0.06, 0.21);

float blob(vec2 p, vec2 c, float r) {
  vec2 d = p - c;
  return r * r / (dot(d, d) + 0.0001);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.35;
  vec2 m = uMouse;
  uv.y += uScroll * 0.35;

  vec2 c1 = vec2(0.32 * sin(t * 0.9) + 0.25, 0.22 * cos(t * 1.1) + 0.12);
  vec2 c2 = vec2(0.30 * cos(t * 0.7 + 1.3) + 0.35, 0.25 * sin(t * 0.8 + 2.0) - 0.08);
  vec2 c3 = vec2(0.28 * sin(t * 1.2 + 4.0) + 0.15, 0.20 * cos(t * 0.6 + 1.0) - 0.22);
  vec2 c4 = mix(vec2(0.45, 0.05), m, 0.85);

  float f1 = blob(uv, c1, 0.17);
  float f2 = blob(uv, c2, 0.19);
  float f3 = blob(uv, c3, 0.16);
  float f4 = blob(uv, c4, 0.11);
  float f = f1 + f2 + f3 + f4;

  vec3 col = (sun * f1 + flame * f2 + rose * f3 + mix(rose, sun, 0.4) * f4) / f;
  float body = smoothstep(0.95, 1.2, f);
  float glow = smoothstep(0.15, 1.2, f) * 0.35;
  float shade = clamp(1.0 - (f - 1.6) * 0.015, 0.85, 1.0);
  float rim = smoothstep(1.5, 1.0, f) * body;
  vec3 c = col * body * shade + col * glow + vec3(1.0, 0.85, 0.7) * rim * 0.25;
  c = mix(c, wine * body, smoothstep(0.0, -0.45, uv.y) * 0.5);
  c *= 1.0 - 0.35 * length(uv * vec2(0.6, 1.0));
  gl_FragColor = vec4(c, 1.0);
}
`
const vert = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.0,1.0); }`

export default function BlobField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false })
    if (!gl) {
      canvas.classList.add('hidden')
      return
    }
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vert))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag))
    gl.linkProgram(prog)
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uTime = gl.getUniformLocation(prog, 'uTime')
    const uMouse = gl.getUniformLocation(prog, 'uMouse')
    const uScroll = gl.getUniformLocation(prog, 'uScroll')

    const target = { x: 0.45, y: 0.05 }
    const mouse = { x: 0.45, y: 0.05 }
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      target.x = (e.clientX - r.left - r.width / 2) / r.height
      target.y = -(e.clientY - r.top - r.height / 2) / r.height
    }
    window.addEventListener('pointermove', onMove)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5) * 0.75
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    const start = performance.now()
    const draw = () => {
      raf = requestAnimationFrame(draw)
      if (!visible) return
      mouse.x += (target.x - mouse.x) * 0.05
      mouse.y += (target.y - mouse.y) * 0.05
      const r = canvas.getBoundingClientRect()
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, reduced ? 4 : (performance.now() - start) / 1000)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.uniform1f(uScroll, Math.max(0, -r.top / r.height))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className={`block h-full w-full ${className}`} aria-hidden />
}
