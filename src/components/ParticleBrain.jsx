import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { brainPoints } from './brainPoints'

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute vec3 aNormal;
  attribute float aLine;
  attribute float aSeed;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // The brain breathes gently.
    vec3 p = position + aNormal * sin(uTime * 1.3 + aSeed * 40.0) * 0.008;

    // About one point in nine drifts off the surface, fading as it goes, then starts again.
    float emit = step(0.89, fract(aSeed * 7.13));
    float life = fract(uTime * 0.11 + aSeed * 5.0);
    p += (aNormal + vec3(0.0, 0.35, 0.0)) * emit * life * 0.4;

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

    // The far side stays faint, so the near side reads as solid.
    float lit = 0.62 + rim * 0.5 + aLine * 0.5;
    float twinkle = 0.8 + 0.2 * sin(uTime * 2.4 + aSeed * 200.0);
    float drifting = mix(1.0, (1.0 - life) * (1.0 - life), emit);
    vAlpha = lit * mix(0.1, 1.0, front) * twinkle * drifting;
    gl_PointSize = uSize * (0.7 + aSeed * 0.7) * mix(1.0, 1.0 - 0.45 * life, emit) * (4.0 / -view.z);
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

// A brain made of points at a three-quarter angle. It sways slowly rather than
// spinning, breathes, twinkles and lets off drifting particles.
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
    const uniforms = { uTime: { value: 0 }, uSize: { value: ratio * 2.8 } }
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
    points.add(core.group)

    let built = false
    // Worked out shortly before the section is reached, so it is there when it arrives.
    const build = () => {
      const { positions, normals, lines } = brainPoints(small ? 35000 : 80000)
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute('aNormal', new THREE.BufferAttribute(normals, 3))
      geometry.setAttribute('aLine', new THREE.BufferAttribute(lines, 1))
      geometry.setAttribute('aSeed', new THREE.BufferAttribute(Float32Array.from(lines, Math.random), 1))
      built = true
    }

    const draw = () => {
      // A slow sway of about 15 degrees either side of its resting angle, not a full turn.
      points.rotation.y = 0.2 + (reduced ? 0 : Math.sin(uniforms.uTime.value * 0.4) * 0.26)
      points.rotation.x = 0.08
      points.position.y = 0.14
      core.halo.scale.setScalar(0.45 + (reduced ? 0 : Math.sin(uniforms.uTime.value * 2) * 0.04)) // the light pulses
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
      uniforms.uTime.value += Math.min((now - last) / 1000, 0.05)
      last = now
      draw()
    }

    // Worked out a screen before it is reached, so it is there when it arrives;
    // animated only while on, or close to, the screen.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !built) build()
        if (reduced) {
          if (built) draw()
        } else renderer.setAnimationLoop(entry.isIntersecting ? tick : null)
      },
      { rootMargin: '100% 0px' },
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
