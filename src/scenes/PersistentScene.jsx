import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { CatmullRomCurve3, Vector3 } from 'three'
import { ScrollTrigger } from '../utils/gsap'
import { scrollState } from '../utils/scrollState'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const NAVY = '#101D38'
const CORE = '#1B2C52'
const GREY = '#D5DCEC'
const ACCENT = '#F28C28'

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

/** Relie la progression du défilement à l'état partagé de la scène. */
function ScrollDriver() {
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        scrollState.value = self.progress
      },
    })
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => {
      trigger.kill()
      window.removeEventListener('load', refresh)
    }
  }, [])
  return null
}

function CameraRig({ reduced }) {
  const { camera } = useThree()
  useFrame(() => {
    if (reduced) return
    const progress = scrollState.value
    camera.position.z += (9.8 - progress * 1.6 - camera.position.z) * 0.025
    camera.position.y += (progress * 0.55 - 0.1 - camera.position.y) * 0.025
    camera.lookAt(0, 0.4, 0)
  })
  return null
}

function makeCurve(points) {
  return new CatmullRomCurve3(
    points.map((point) => new Vector3(...point)),
    false,
    'catmullrom',
    0.45,
  )
}

/**
 * Sculpture abstraite d'un réseau de développement : un noyau de code relié à
 * des nœuds sur des orbites — une métaphore du graphe, des itérations et des
 * connexions, sans forme d'arbre.
 */
function DevNetwork({ reduced, detailed }) {
  const sculpture = useRef(null)
  const orbit = useRef(null)
  const lights = useRef(null)

  const rings = useMemo(
    () => [
      { id: 'inner', radius: 1.05, tilt: [0.3, 0.25, 0.1], count: detailed ? 6 : 5 },
      { id: 'middle', radius: 1.7, tilt: [1.15, -0.35, 0.45], count: detailed ? 8 : 6 },
      { id: 'outer', radius: 2.35, tilt: [0.65, 0.8, -0.4], count: detailed ? 9 : 6 },
    ],
    [detailed],
  )

  const nodes = useMemo(
    () =>
      rings.flatMap((ring, ringIndex) =>
        Array.from({ length: ring.count }, (_, index) => {
          const angle = (index / ring.count) * Math.PI * 2 + ringIndex * 0.37
          const x = Math.cos(angle) * ring.radius
          const y = Math.sin(angle) * ring.radius
          return {
            id: `${ring.id}-${index}`,
            ring: ring.id,
            position: [x, y, 0],
            curve: makeCurve([
              [0, 0, 0],
              [x * 0.45, y * 0.45, 0.12],
              [x, y, 0],
            ]),
            accent: (index + ringIndex) % 4 === 0,
            size: ringIndex === 2 ? 0.09 : 0.075,
          }
        }),
      ),
    [rings],
  )

  useFrame((_, delta) => {
    if (reduced) return
    const progress = scrollState.value

    if (sculpture.current) {
      sculpture.current.rotation.y += delta * 0.05
      sculpture.current.rotation.x = -0.08 + progress * 0.24
      sculpture.current.position.y = Math.sin(progress * Math.PI * 2) * 0.12
      sculpture.current.scale.setScalar(0.86 + progress * 0.08)
    }
    if (orbit.current) {
      orbit.current.rotation.y -= delta * (0.045 + progress * 0.05)
      orbit.current.rotation.z += delta * 0.012
    }
    if (lights.current) {
      lights.current.intensity = 5 + progress * 4
    }
  })

  return (
    <group ref={sculpture} position={[0, -0.1, 0]}>
      {/* Noyau : le code en construction */}
      <mesh>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.4} depthWrite={false} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color={CORE} roughness={0.35} metalness={0.35} />
      </mesh>

      {/* Orbites et connexions : les itérations et les branches du graphe */}
      <group ref={orbit}>
        {rings.map((ring) => (
          <group key={ring.id} rotation={ring.tilt}>
            <mesh>
              <torusGeometry args={[ring.radius, 0.009, 6, 128]} />
              <meshBasicMaterial color={GREY} transparent opacity={0.2} depthWrite={false} />
            </mesh>
            {nodes
              .filter((node) => node.ring === ring.id)
              .map((node) => (
                <group key={node.id}>
                  <mesh>
                    <tubeGeometry args={[node.curve, 14, 0.014, 5, false]} />
                    <meshBasicMaterial color={GREY} transparent opacity={0.28} depthWrite={false} />
                  </mesh>
                  <mesh position={node.position}>
                    {node.accent ? (
                      <octahedronGeometry args={[node.size + 0.02, 0]} />
                    ) : (
                      <icosahedronGeometry args={[node.size, 0]} />
                    )}
                    <meshBasicMaterial
                      color={node.accent ? ACCENT : GREY}
                      transparent
                      opacity={0.9}
                    />
                  </mesh>
                </group>
              ))}
          </group>
        ))}
      </group>

      <pointLight ref={lights} position={[0, 0, 2.6]} intensity={5} color={ACCENT} distance={10} />
    </group>
  )
}

function Constellation({ reduced, count }) {
  const points = useRef(null)
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const angle = index * 2.399963
      const radius = 3.2 + (index % 7) * 0.42
      array[index * 3] = Math.cos(angle) * radius
      array[index * 3 + 1] = -1.4 + (index % 11) * 0.48
      array[index * 3 + 2] = Math.sin(angle) * radius
    }
    return array
  }, [count])

  useFrame((_, delta) => {
    if (reduced || !points.current) return
    points.current.rotation.y += delta * 0.012
    points.current.rotation.z = scrollState.value * 0.1
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={GREY}
        size={0.032}
        sizeAttenuation
        transparent
        opacity={0.45}
        depthWrite={false}
      />
    </points>
  )
}

export default function PersistentScene() {
  const reduced = usePrefersReducedMotion()
  const supported = typeof window !== 'undefined' ? supportsWebGL() : false
  const mobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false
  const detailed = !mobile && !reduced
  const [visible, setVisible] = useState(() => typeof document === 'undefined' || !document.hidden)

  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  const sculpture = <DevNetwork reduced={reduced} detailed={detailed} />

  return (
    <>
      <ScrollDriver />
      {supported ? (
        <Canvas
          frameloop={reduced || !visible ? 'demand' : 'always'}
          dpr={[1, mobile ? 1 : 1.5]}
          camera={{ position: [0, -0.1, 9.8], fov: 42, near: 0.1, far: 60 }}
          gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 5, 4]} intensity={1.25} color={GREY} />
          <pointLight position={[-4, -1, 3]} intensity={4} color={NAVY} distance={14} />
          <Suspense fallback={null}>
            <CameraRig reduced={reduced} />
            {reduced ? sculpture : (
              <Float speed={0.8} rotationIntensity={0.12} floatIntensity={0.22}>
                {sculpture}
              </Float>
            )}
            <Constellation reduced={reduced} count={reduced ? 60 : mobile ? 60 : 140} />
          </Suspense>
        </Canvas>
      ) : (
        <div className="scene-fallback" />
      )}
    </>
  )
}
