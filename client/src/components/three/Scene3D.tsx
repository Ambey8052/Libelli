import { useMemo, useRef, Suspense, useEffect, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { Float, RoundedBox, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { Heart } from './Heart'
import { INK, RED, SKIN, pointer, reduced, type GroupProps } from './brand'

function useFloatSpeed(s = 1) { return useMemo(() => (reduced() ? 0 : s), [s]) }

/* ---------------- icons ---------------- */
function Bubble(props: GroupProps) {
  return (
    <group {...props}>
      <RoundedBox args={[1.3, 0.9, 0.35]} radius={0.2} smoothness={6}>
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </RoundedBox>
      <mesh position={[-0.38, -0.52, 0]} rotation={[0, 0, Math.PI * 0.85]}>
        <coneGeometry args={[0.16, 0.34, 3]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </mesh>
      {[-0.32, 0, 0.32].map(x => (
        <mesh key={x} position={[x, 0, 0.19]}><sphereGeometry args={[0.09, 20, 20]} /><meshStandardMaterial color={INK} /></mesh>
      ))}
    </group>
  )
}

function Play(props: GroupProps) {
  return (
    <group {...props}>
      <RoundedBox args={[1.25, 0.9, 0.35]} radius={0.24} smoothness={6}>
        <meshStandardMaterial color={RED} roughness={0.25} />
      </RoundedBox>
      <mesh position={[0.05, 0, 0.18]} rotation={[Math.PI / 2, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 0.08, 3]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

function Megaphone(props: GroupProps) {
  return (
    <group {...props}>
      <mesh rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.5, 0.18, 0.95, 32, 1, true]} />
        <meshStandardMaterial color={RED} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-0.55, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 0.25, 24]} />
        <meshStandardMaterial color={INK} />
      </mesh>
      <mesh position={[-0.42, -0.32, 0]}>
        <capsuleGeometry args={[0.08, 0.3, 6, 12]} />
        <meshStandardMaterial color={INK} />
      </mesh>
    </group>
  )
}

function Pin(props: GroupProps) {
  // a "new lead" badge: white disc with a red plus
  return (
    <group {...props}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.5, 0.5, 0.2, 48]} /><meshStandardMaterial color="#ffffff" roughness={0.3} /></mesh>
      <RoundedBox args={[0.5, 0.13, 0.08]} radius={0.04} position={[0, 0, 0.12]}><meshStandardMaterial color={RED} /></RoundedBox>
      <RoundedBox args={[0.13, 0.5, 0.08]} radius={0.04} position={[0, 0, 0.12]}><meshStandardMaterial color={RED} /></RoundedBox>
    </group>
  )
}

function Parallax({ children, strength = 0.25 }: { children: React.ReactNode; strength?: number }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => {
    if (!g.current || reduced()) return
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, pointer.x * strength, 0.06)
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -pointer.y * strength * 0.6, 0.06)
  })
  return <group ref={g}>{children}</group>
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <directionalLight position={[-4, -2, 2]} intensity={0.4} color="#ffd6d6" />
      <hemisphereLight args={['#ffffff', '#ffb3bd', 0.6]} />
      <pointLight position={[0, 2, 6]} intensity={18} />
    </>
  )
}

/** Floating 3D icons around the hero phone. */
export function HeroIcons() {
  const sp = useFloatSpeed(1.6)
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 7], fov: 40 }} gl={{ antialias: true, alpha: true }} style={{ pointerEvents: 'none' }}>
      <Suspense fallback={null}>
        <Lights />
        <Parallax strength={0.35}>
          <Float speed={sp} rotationIntensity={0.9} floatIntensity={1}><Heart position={[-1.95, 2.05, -0.4]} rotation={[0.2, 0.4, 0.15]} scale={0.75} /></Float>
          <Float speed={sp * 0.9} rotationIntensity={0.7} floatIntensity={1}><Bubble position={[1.95, 2.05, -0.6]} rotation={[0.1, -0.5, -0.1]} scale={0.6} /></Float>
          <Float speed={sp * 1.1} rotationIntensity={0.8} floatIntensity={1}><Play position={[2.0, -0.75, -0.3]} rotation={[-0.15, -0.6, 0.12]} scale={0.6} /></Float>
          <Float speed={sp * 0.8} rotationIntensity={0.6} floatIntensity={1}><Megaphone position={[-2.0, -1.95, -0.3]} rotation={[0.2, 0.6, 0.35]} scale={0.65} /></Float>
          <Float speed={sp * 1.2} rotationIntensity={1} floatIntensity={1}><Pin position={[1.55, -2.15, 0]} rotation={[0.3, 0.3, 0]} scale={0.45} /></Float>
        </Parallax>
      </Suspense>
    </Canvas>
  )
}

/* ---------------- the logo in 3D ---------------- */
function Logo3D() {
  const data = useLoader(SVGLoader, './logo-outline.svg')
  const geo = useMemo(() => {
    const shapes = data.paths.flatMap(p => SVGLoader.createShapes(p))
    const g = new THREE.ExtrudeGeometry(shapes, { depth: 60, bevelEnabled: true, bevelSegments: 4, bevelSize: 6, bevelThickness: 8, curveSegments: 8 })
    g.center(); return g
  }, [data])
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current || reduced()) return
    const t = clock.getElapsedTime()
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, pointer.x * 0.35 + Math.sin(t * 0.6) * 0.08, 0.05)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -pointer.y * 0.2, 0.05)
  })
  return (
    <group ref={ref}>
      {/* SVG y points down: flip it */}
      <mesh geometry={geo} scale={[0.0042, -0.0042, 0.0042]}>
        <meshStandardMaterial color="#ffffff" roughness={0.22} metalness={0.05} />
      </mesh>
    </group>
  )
}

/* ---------------- the mascot ---------------- */
function Mascot(props: GroupProps) {
  const head = useRef<THREE.Group>(null)
  const arm = useRef<THREE.Group>(null)
  const body = useRef<THREE.Group>(null)
  const eyes = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (reduced()) return
    if (arm.current) arm.current.rotation.z = 2.3 + Math.sin(t * 6) * 0.35
    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, pointer.x * 0.6, 0.08)
      head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, -pointer.y * 0.3, 0.08)
    }
    if (body.current) body.current.position.y = Math.abs(Math.sin(t * 2.2)) * 0.08
    if (eyes.current) eyes.current.scale.y = Math.sin(t * 1.3) > 0.985 ? 0.1 : 1 // blink
  })
  const skin = <meshStandardMaterial color={SKIN} roughness={0.55} />
  const ink = <meshStandardMaterial color={INK} roughness={0.5} />
  return (
    <group {...props}>
      <group ref={body}>
        {/* body: white tee with a red heart */}
        <mesh position={[0, 0, 0]}><capsuleGeometry args={[0.55, 0.6, 12, 24]} /><meshStandardMaterial color="#ffffff" roughness={0.6} /></mesh>
        <Heart position={[0, 0.12, 0.55]} scale={0.32} />
        {/* legs */}
        <mesh position={[-0.22, -0.95, 0]}><capsuleGeometry args={[0.16, 0.35, 8, 16]} />{ink}</mesh>
        <mesh position={[0.22, -0.95, 0]}><capsuleGeometry args={[0.16, 0.35, 8, 16]} />{ink}</mesh>
        {/* left arm holds a phone */}
        <group position={[-0.58, 0.25, 0]} rotation={[0, 0, -0.5]}>
          <mesh position={[0, -0.35, 0]}><capsuleGeometry args={[0.13, 0.45, 8, 16]} /><meshStandardMaterial color="#ffffff" roughness={0.6} /></mesh>
          <group position={[0.12, -0.75, 0.2]} rotation={[0.2, 0.4, 0.5]}>
            <RoundedBox args={[0.42, 0.75, 0.07]} radius={0.06}>{ink}</RoundedBox>
            <mesh position={[0, 0, 0.04]}><planeGeometry args={[0.34, 0.62]} /><meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.4} /></mesh>
          </group>
        </group>
        {/* right arm waves */}
        <group ref={arm} position={[0.55, 0.35, 0]} rotation={[0, 0, 2.3]}>
          <mesh position={[0, -0.35, 0]}><capsuleGeometry args={[0.13, 0.45, 8, 16]} /><meshStandardMaterial color="#ffffff" roughness={0.6} /></mesh>
          <mesh position={[0, -0.72, 0]}><sphereGeometry args={[0.16, 20, 20]} />{skin}</mesh>
        </group>
        {/* head */}
        <group ref={head} position={[0, 1.15, 0]}>
          <mesh><sphereGeometry args={[0.58, 40, 40]} />{skin}</mesh>
          <mesh position={[0, 0.2, -0.04]} scale={[1.04, 0.8, 1.04]}><sphereGeometry args={[0.6, 40, 40, 0, Math.PI * 2, 0, Math.PI / 2]} />{ink}</mesh>
          <group ref={eyes} position={[0, 0.02, 0.52]}>
            <mesh position={[-0.18, 0, 0]}><sphereGeometry args={[0.07, 16, 16]} />{ink}</mesh>
            <mesh position={[0.18, 0, 0]}><sphereGeometry args={[0.07, 16, 16]} />{ink}</mesh>
          </group>
          <mesh position={[0, -0.16, 0.5]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.13, 0.03, 10, 24, Math.PI]} />{ink}</mesh>
          <mesh position={[-0.3, -0.1, 0.45]}><sphereGeometry args={[0.07, 16, 16]} /><meshStandardMaterial color={RED} transparent opacity={0.35} /></mesh>
          <mesh position={[0.3, -0.1, 0.45]}><sphereGeometry args={[0.07, 16, 16]} /><meshStandardMaterial color={RED} transparent opacity={0.35} /></mesh>
        </group>
      </group>
    </group>
  )
}

/** The red closing band: the logo in 3D, the mascot waving, icons drifting. */
export function BrandScene() {
  const sp = useFloatSpeed(1.4)
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const m = window.matchMedia('(max-width: 767px)')
    const on = () => setNarrow(m.matches); on(); m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 8], fov: 38 }} gl={{ antialias: true, alpha: true }} style={{ pointerEvents: 'none' }}>
      <Suspense fallback={null}>
        <Lights />
        <group position={narrow ? [0, 1.2, 0] : [-1.3, 0.2, 0]} scale={narrow ? 0.62 : 1}>
          <Float speed={sp * 0.6} rotationIntensity={0.15} floatIntensity={0.5}><Logo3D /></Float>
        </group>
        <group position={narrow ? [0, -1.7, 0] : [3.5, -0.6, 0.5]} rotation={[0, -0.35, 0]} scale={narrow ? 0.8 : 1}>
          <Mascot />
        </group>
        <ContactShadows position={[narrow ? 0 : 3.5, narrow ? -2.75 : -1.95, 0]} opacity={0.35} scale={4} blur={2.4} far={2} color="#5a0010" />
        <Float speed={sp} rotationIntensity={1} floatIntensity={1.2}><Bubble position={narrow ? [1.9, 2.9, -1] : [1.8, 1.9, -0.5]} scale={0.55} rotation={[0, -0.4, 0]} /></Float>
        <Float speed={sp * 1.2} rotationIntensity={1} floatIntensity={1.2}><Heart position={narrow ? [-1.9, 2.6, -1] : [-4.6, 1.6, -0.8]} scale={0.7} /></Float>
        <Float speed={sp * 0.9} rotationIntensity={1} floatIntensity={1}><Pin position={narrow ? [-1.8, -1, 0] : [-3.4, -1.6, 0]} scale={0.5} /></Float>
      </Suspense>
    </Canvas>
  )
}
