import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { heroReady, whenRevealed } from '../splash'
import { sampleImage } from './sampleImage'

const FOV = 35

const figureVertex = /* glsl */ `
  attribute vec3 p0; attribute vec3 p1; attribute vec3 p2;
  attribute vec3 c0; attribute vec3 c1; attribute vec3 c2;
  attribute vec4 seed;
  uniform float uTime, uProgress, uFrom, uTo, uRatio, uSize, uMotion;
  uniform vec3 uScale, uCrisp;
  uniform vec2 uCenter, uMouse;
  varying vec3 vColor;
  varying float vAlpha;

  vec3 shape(float i) { return i < 0.5 ? p0 * uScale.x : i < 1.5 ? p1 * uScale.y : p2 * uScale.z; }
  vec3 tint(float i) { return i < 0.5 ? c0 : i < 1.5 ? c1 : c2; }
  float pick(vec3 v, float i) { return i < 0.5 ? v.x : i < 1.5 ? v.y : v.z; }

  void main() {
    // Every dot leaves at a slightly different moment.
    float t = clamp(uProgress * 1.5 - seed.x * 0.5, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 pos = mix(shape(uFrom), shape(uTo), t);
    vec3 color = mix(tint(uFrom), tint(uTo), t);
    // 1 while showing a detailed picture: smaller, steadier dots.
    float crisp = mix(pick(uCrisp, uFrom), pick(uCrisp, uTo), t);
    float loose = 1.0 - crisp * 0.75;

    // Between two shapes the dots swirl out into a flat galaxy.
    float burst = sin(t * 3.14159265);
    float angle = burst * (1.4 + seed.y * 2.2);
    mat2 spin = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
    pos.xz = spin * pos.xz;
    pos.x *= 1.0 + burst * (0.3 + seed.z * 1.1);
    pos.y *= 1.0 - burst * 0.65;
    pos.z += burst * (seed.w - 0.5) * 220.0;

    // Gentle drift so the picture is never completely still.
    pos.x += sin(uTime * (0.5 + seed.y) + seed.z * 6.283) * 1.5 * uMotion * loose;
    pos.y += cos(uTime * (0.4 + seed.w) + seed.x * 6.283) * 1.5 * uMotion * loose;
    // A few stray dots float off the edges.
    if (seed.w > 0.96) pos.xy += (seed.xy - 0.5) * 60.0 * (1.0 - crisp);

    pos.xy += uCenter;

    // The pointer pushes dots aside.
    vec2 away = pos.xy - uMouse;
    float push = 1.0 - smoothstep(0.0, 90.0, length(away));
    pos.xy += normalize(away + 0.001) * push * 38.0 * uMotion;

    float twinkle = 0.75 + 0.25 * sin(uTime * (1.0 + 3.0 * seed.w) + seed.x * 40.0) * uMotion;
    float spark = pow(max(0.0, sin(uTime * 0.9 + seed.z * 90.0)), 40.0) * step(0.9, seed.y) * uMotion;

    // A band of light sweeps diagonally across the figure.
    float sweep = mod(uTime * 190.0, 1800.0) - 900.0;
    float shine = (1.0 - smoothstep(0.0, 70.0, abs((pos.x - uCenter.x) * 0.5 + (pos.y - uCenter.y) - sweep))) * uMotion;

    vColor = color * (1.0 + shine * 0.9 + spark * 1.5);
    vAlpha = twinkle * mix(0.6, 0.85, crisp) + spark * 0.3;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float body = mix(0.9 + seed.y * seed.y * 2.0, 1.5 + seed.y * 0.5, crisp);
    gl_PointSize = (body + spark * mix(4.0, 2.0, crisp)) * uSize * uRatio;
  }
`

// Spiral dust disc under the figure, and the far stars.
const dustVertex = /* glsl */ `
  attribute vec4 seed;
  uniform float uTime, uRatio, uMotion, uRadius, uSpeed;
  uniform vec2 uCenter;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    float a = uTime * uSpeed * uMotion;
    pos.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * pos.xz;
    pos *= uRadius;
    // Tip the disc towards the viewer.
    pos.yz = mat2(0.97, 0.24, -0.24, 0.97) * pos.yz;
    pos.xy += uCenter;

    vColor = mix(vec3(0.31, 0.27, 0.9), vec3(0.85, 0.87, 1.0), seed.x);
    vAlpha = (0.25 + 0.55 * seed.y) * (0.7 + 0.3 * sin(uTime * (0.8 + 2.0 * seed.z) + seed.w * 30.0));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = (0.8 + seed.z * seed.z * 2.2) * uRatio;
  }
`

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.1, d) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`

const randomSeeds = (count) => Float32Array.from({ length: count * 4 }, Math.random)

function makePoints(geometry, vertexShader, uniforms) {
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader: fragment,
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  })
  const points = new THREE.Points(geometry, material)
  points.frustumCulled = false
  return points
}

function dustGeometry(count, place) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) positions.set(place(), i * 3)
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('seed', new THREE.BufferAttribute(randomSeeds(count), 4))
  return geometry
}

// Three-armed spiral lying flat, radius about 1.
function spiralPoint() {
  const r = 0.28 + Math.pow(Math.random(), 0.8) * 0.72
  const arm = (Math.floor(Math.random() * 3) / 3) * Math.PI * 2
  const spread = (Math.random() - 0.5) * (Math.random() < 0.75 ? 0.35 : 2.2)
  const a = arm + r * 6 + spread
  return [Math.cos(a) * r, (Math.random() - 0.5) * 0.03, Math.sin(a) * r]
}

export default function ParticleField({ shapes, active, stageRef }) {
  const hostRef = useRef(null)
  const apiRef = useRef(null)
  const activeRef = useRef(active)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    activeRef.current = active
    apiRef.current?.show(active)
  }, [active])

  useEffect(() => {
    const host = hostRef.current
    const stage = stageRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1
    let disposed = false
    let cleanup = () => {}

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
    } catch {
      heroReady()
      setFailed(true)
      return
    }

    const count = window.innerWidth < 768 ? 32000 : 90000

    Promise.all(shapes.map((s) => sampleImage(s, count)))
      .then((samples) => {
        if (disposed) return
        const ratio = Math.min(window.devicePixelRatio, 2)
        renderer.setPixelRatio(ratio)
        host.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 10000)

        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute('position', new THREE.BufferAttribute(samples[0].positions, 3))
        samples.forEach((s, i) => {
          geometry.setAttribute(`p${i}`, new THREE.BufferAttribute(s.positions, 3))
          geometry.setAttribute(`c${i}`, new THREE.BufferAttribute(s.colors, 3))
        })
        geometry.setAttribute('seed', new THREE.BufferAttribute(randomSeeds(count), 4))

        const shared = { uTime: { value: 0 }, uRatio: { value: ratio }, uMotion: { value: motion } }
        const uniforms = {
          ...shared,
          // Starts mid-transition so the first picture assembles on load.
          uFrom: { value: activeRef.current },
          uTo: { value: activeRef.current },
          uProgress: { value: motion ? 0 : 1 },
          uScale: { value: new THREE.Vector3(1, 1, 1) },
          uCrisp: { value: new THREE.Vector3(...shapes.map((s) => (s.detailed ? 1 : 0))) },
          uSize: { value: 1 },
          uCenter: { value: new THREE.Vector2() },
          uMouse: { value: new THREE.Vector2(1e5, 1e5) },
        }
        const disc = {
          ...shared,
          uRadius: { value: 1 },
          uSpeed: { value: 0.09 },
          uCenter: { value: new THREE.Vector2() },
        }
        const sky = {
          ...shared,
          uRadius: { value: 1 },
          uSpeed: { value: 0 },
          uCenter: { value: new THREE.Vector2() },
        }

        const stars = makePoints(
          dustGeometry(220, () => [(Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, -0.1]),
          dustVertex,
          sky,
        )
        const dust = makePoints(dustGeometry(count < 50000 ? 3500 : 8000, spiralPoint), dustVertex, disc)
        const figure = makePoints(geometry, figureVertex, uniforms)
        scene.add(stars, dust, figure)

        let width = 1
        let height = 1
        const resize = () => {
          const box = host.getBoundingClientRect()
          const area = stage.getBoundingClientRect()
          width = box.width
          height = box.height
          renderer.setSize(width, height)
          camera.aspect = width / height
          // At depth 0, one world unit equals one CSS pixel.
          camera.position.z = height / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2))
          camera.updateProjectionMatrix()

          const cx = area.left + area.width / 2 - box.left - width / 2
          const cy = height / 2 - (area.top + area.height / 2 - box.top)
          uniforms.uCenter.value.set(cx, cy)
          const fit = samples.map(
            (s, i) => Math.min(area.height * 0.96, (area.width * 0.9) / s.aspect) * (shapes[i].size ?? 1),
          )
          uniforms.uScale.value.set(...fit)
          uniforms.uSize.value = THREE.MathUtils.clamp(area.height / 480, 0.75, 1.25)
          disc.uCenter.value.set(cx, cy - area.height * 0.3)
          disc.uRadius.value = Math.min(width * 0.48, area.height * 1.25)
          sky.uRadius.value = Math.max(width, height) / 1.6
        }
        resize()
        const observer = new ResizeObserver(resize)
        observer.observe(host)
        observer.observe(stage)

        const onPointer = (e) => {
          const box = host.getBoundingClientRect()
          uniforms.uMouse.value.set(e.clientX - box.left - width / 2, height / 2 - (e.clientY - box.top))
        }
        const onLeave = () => uniforms.uMouse.value.set(1e5, 1e5)
        window.addEventListener('pointermove', onPointer)
        window.addEventListener('pointerup', onLeave)
        document.documentElement.addEventListener('pointerleave', onLeave)

        let tween
        const morph = () => {
          tween?.kill()
          uniforms.uProgress.value = 0
          tween = gsap.to(uniforms.uProgress, { value: 1, duration: 2.6, ease: 'none' })
        }
        // The first picture assembles once the preloader is out of the way.
        const cancelIntro = motion ? whenRevealed(morph) : () => {}
        heroReady()
        apiRef.current = {
          show(next) {
            if (next === uniforms.uTo.value) return
            uniforms.uFrom.value = uniforms.uTo.value
            uniforms.uTo.value = next
            if (motion) morph()
          },
        }

        const timer = new THREE.Timer()
        const render = (now) => {
          timer.update(now)
          shared.uTime.value = timer.getElapsed()
          renderer.render(scene, camera)
        }
        const visibility = new IntersectionObserver(([entry]) => {
          renderer.setAnimationLoop(entry.isIntersecting ? render : null)
        })
        visibility.observe(host)

        cleanup = () => {
          cancelIntro()
          tween?.kill()
          observer.disconnect()
          visibility.disconnect()
          window.removeEventListener('pointermove', onPointer)
          window.removeEventListener('pointerup', onLeave)
          document.documentElement.removeEventListener('pointerleave', onLeave)
          renderer.setAnimationLoop(null)
          scene.children.forEach((child) => {
            child.geometry.dispose()
            child.material.dispose()
          })
          renderer.domElement.remove()
          apiRef.current = null
        }
      })
      .catch((error) => {
        console.error(error)
        heroReady()
        if (!disposed) setFailed(true)
      })

    return () => {
      disposed = true
      cleanup()
      renderer.dispose()
    }
  }, [shapes, stageRef])

  return (
    <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {failed && (
        <img src={shapes[active].src} alt="" className="absolute top-1/2 left-1/2 max-h-1/2 -translate-1/2 opacity-70" />
      )}
    </div>
  )
}
