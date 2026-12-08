import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { brainPoints } from './brainPoints'

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uSize;
  attribute vec3 aNormal;
  attribute float aLine;
  attribute float aSeed;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Gather in from a loose cloud, then breathe gently.
    float t = clamp(uProgress * 1.6 - aSeed * 0.6, 0.0, 1.0);
    float scatter = pow(1.0 - t, 3.0);
    vec3 drift = vec3(sin(aSeed * 91.0), cos(aSeed * 47.0), sin(aSeed * 23.0));
    vec3 p = position + drift * scatter * 1.8;
    p += aNormal * sin(uTime * 1.3 + aSeed * 40.0) * 0.008;

    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * view;

    // Brighter around the outline, like light passing through.
    float facing = dot(normalize(normalMatrix * aNormal), normalize(-view.xyz));
    float rim = pow(1.0 - abs(facing), 2.0);
    float front = smoothstep(-0.15, 0.35, facing);

    float height = smoothstep(-0.8, 0.8, position.y);
    vec3 low = vec3(0.36, 0.3, 0.98);
    vec3 high = vec3(0.84, 0.85, 1.0);
    vColor = mix(low, high, height);
    vColor = mix(vColor, vec3(1.0), clamp(rim * 0.55 + aLine * 0.4, 0.0, 1.0));

    float twinkle = 0.8 + 0.2 * sin(uTime * 2.4 + aSeed * 200.0);
    // The far side stays faint, so the near side reads as solid.
    float lit = 0.62 + rim * 0.5 + aLine * 0.5;
    vAlpha = lit * mix(0.1, 1.0, front) * twinkle * t;
    gl_PointSize = uSize * (0.7 + aSeed * 0.7) * (4.0 / -view.z);
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, vAlpha * smoothstep(0.5, 0.2, d));
  }
`

// The glowing ball in the middle of the brain, and the soft light around it.
function createCore() {
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 48, 48),
    new THREE.ShaderMaterial({
      vertexShader: /* glsl */ `
        varying float vFacing;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          vFacing = dot(normalize(normalMatrix * normal), normalize(-view.xyz));
          gl_Position = projectionMatrix * view;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vFacing;
        void main() {
          vec3 color = mix(vec3(0.42, 0.36, 1.0), vec3(0.92, 0.92, 1.0), pow(max(vFacing, 0.0), 2.0));
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    }),
  )

  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const context = canvas.getContext('2d')
  const light = context.createRadialGradient(64, 64, 0, 64, 64, 64)
  light.addColorStop(0, 'rgba(210, 210, 255, 0.45)')
  light.addColorStop(0.25, 'rgba(129, 120, 248, 0.22)')
  light.addColorStop(1, 'rgba(79, 70, 229, 0)')
  context.fillStyle = light
  context.fillRect(0, 0, 128, 128)

  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(canvas),
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  )

  const group = new THREE.Group()
  group.add(ball, halo)
  group.position.set(0, 0.08, 0)

  const dispose = () => {
    ball.geometry.dispose()
    ball.material.dispose()
    halo.material.map.dispose()
    halo.material.dispose()
  }
  return { group, halo, dispose }
}

// A brain made of points that keeps turning.
export default function ParticleBrain() {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.matchMedia('(max-width: 767px)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
    } catch {
      return // no WebGL: the glow and labels still show
    }
    const ratio = Math.min(window.devicePixelRatio, 2)
    renderer.setPixelRatio(ratio)
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20)
    const uniforms = { uTime: { value: 0 }, uProgress: { value: reduced ? 1 : 0 }, uSize: { value: ratio * 2.8 } }
    const geometry = new THREE.BufferGeometry()
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const points = new THREE.Points(geometry, material)
    points.frustumCulled = false
    scene.add(points)
    const core = createCore()
    points.add(core.group) // turns with the brain

    let built = false
    // Worked out only when the section is first reached.
    const build = () => {
      const { positions, normals, lines } = brainPoints(small ? 35000 : 80000)
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute('aNormal', new THREE.BufferAttribute(normals, 3))
      geometry.setAttribute('aLine', new THREE.BufferAttribute(lines, 1))
      geometry.setAttribute('aSeed', new THREE.BufferAttribute(Float32Array.from(lines, Math.random), 1))
      built = true
    }

    const draw = () => {
      const time = uniforms.uTime.value
      points.rotation.y = 0.2 + (reduced ? 0 : time * 0.45) // a full turn every 14s
      points.rotation.x = 0.08
      points.position.y = 0.14
      // Grows in with the brain, then its light slowly pulses.
      core.group.scale.setScalar(uniforms.uProgress.value)
      core.halo.scale.setScalar(0.45 + (reduced ? 0 : Math.sin(time * 2) * 0.04))
      renderer.render(scene, camera)
    }

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = host
      renderer.setSize(width, height)
      camera.aspect = width / height
      // Far enough back for the whole brain to fit, whichever side is tighter.
      camera.position.z = 5 / Math.min(1, camera.aspect)
      camera.updateProjectionMatrix()
      if (built) draw()
    }
    const sizes = new ResizeObserver(resize)
    sizes.observe(host)

    let last = 0
    // The next section slides over this one; no need to draw once it has.
    const cover = host.closest('section').nextElementSibling
    const tick = (now) => {
      if (cover && cover.getBoundingClientRect().top <= 0) return
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      uniforms.uTime.value += delta
      uniforms.uProgress.value = Math.min(1, uniforms.uProgress.value + delta / 2.2)
      draw()
    }

    // Only animate while on screen.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !built) build()
        if (reduced) {
          if (built) draw()
        } else renderer.setAnimationLoop(entry.isIntersecting ? tick : null)
      },
      { threshold: 0.2 },
    )
    seen.observe(host)

    return () => {
      seen.disconnect()
      sizes.disconnect()
      renderer.setAnimationLoop(null)
      geometry.dispose()
      material.dispose()
      core.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} role="img" aria-label="A brain made of glowing points" className="absolute inset-0" />
}
