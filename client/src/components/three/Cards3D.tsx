// Small 3D scenes for the service and pricing cards. They all draw into ONE shared canvas
// (drei <View>), so nine cards cost one WebGL context.
import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { View, Float, RoundedBox, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import { Heart as SharedHeart } from './Heart'
import { INK, PINK, RED, SKIN, WHITE, pointer, reduced, type GroupProps } from './brand'

type G = GroupProps

const M = ({ c, r = 0.35, e }: { c: string; r?: number; e?: number }) =>
  <meshStandardMaterial color={c} roughness={r} emissive={e ? c : '#000000'} emissiveIntensity={e ?? 0} />

/** the one shared canvas: fixed over the page, under the header */
export function CardsCanvas() {
  return (
    <Canvas eventSource={document.getElementById('root')!} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 30 }}>
      <View.Port />
    </Canvas>
  )
}

const TAN = Math.tan(THREE.MathUtils.degToRad(35 / 2))
/** camera at z, pulled back when the card is too narrow to show `fit` world units across */
function Cam({ z, fit }: { z: number; fit?: number }) {
  const { width, height } = useThree(s => s.size)
  const need = fit && width && height ? fit / (2 * TAN * (width / height)) : 0
  return <PerspectiveCamera makeDefault position={[0, 0, Math.max(z, need)]} fov={35} />
}

function Stage({ children, z = 5, fit, hot }: { children: React.ReactNode; z?: number; fit?: number; hot?: boolean }) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (!g.current || reduced()) return
    const tx = pointer.x * 0.35 + (hot ? Math.sin(performance.now() / 300) * 0.08 : 0)
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, tx, 4, dt)
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -pointer.y * 0.2, 4, dt)
    const s = hot ? 1.08 : 1
    g.current.scale.setScalar(THREE.MathUtils.damp(g.current.scale.x, s, 6, dt))
  })
  return (
    <>
      <Cam z={z} fit={fit} />
      <ambientLight intensity={0.8} />
      <hemisphereLight args={['#ffffff', '#ffb3bd', 0.6]} />
      <directionalLight position={[3, 5, 4]} intensity={1.8} />
      <pointLight position={[0, 1, 5]} intensity={10} />
      <group ref={g}>{children}</group>
    </>
  )
}

/* ---------- helpers ---------- */
const Heart = (p: G) => <SharedHeart size={0.04} {...p} />
function Phone({ screen = RED, ...p }: G & { screen?: string }) {
  return (
    <group {...p}>
      <RoundedBox args={[1.1, 2.1, 0.14]} radius={0.12} smoothness={5}><M c={INK} /></RoundedBox>
      <RoundedBox args={[0.96, 1.9, 0.02]} radius={0.06} position={[0, 0, 0.075]}><M c={screen} r={0.5} /></RoundedBox>
    </group>
  )
}

/* ---------- the six services ---------- */
function Social() {
  const tiles = useRef<THREE.Group>(null)
  const hearts = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (reduced()) return
    const t = clock.getElapsedTime()
    tiles.current?.children.forEach((c, i) => { const k = (Math.sin(t * 2.4 - i * 0.6) + 1) / 2; c.scale.setScalar(0.75 + k * 0.25) })
    hearts.current?.children.forEach((c, i) => { const k = (t * 0.55 + i / 3) % 1; c.position.y = -0.4 + k * 1.9; c.position.x = 0.95 + Math.sin(k * 6 + i) * 0.15; c.scale.setScalar(Math.sin(k * Math.PI) * 0.9) })
  })
  return (
    <>
      <Phone screen={WHITE} position={[-0.15, 0, 0]} rotation={[0, 0.25, 0]} />
      <group ref={tiles} position={[-0.15, 0.25, 0.1]} rotation={[0, 0.25, 0]}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <RoundedBox key={i} args={[0.26, 0.26, 0.05]} radius={0.04} position={[(i % 3 - 1) * 0.29, i < 3 ? 0.18 : -0.12, 0]}>
            <M c={i % 2 ? PINK : RED} />
          </RoundedBox>
        ))}
      </group>
      <group ref={hearts}>{[0, 1, 2].map(i => <Heart key={i} />)}</group>
    </>
  )
}

function Ads() {
  const arrow = useRef<THREE.Group>(null)
  const board = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (reduced()) { if (arrow.current) arrow.current.position.set(0.05, 0.05, 0.25); return }
    const t = clock.getElapsedTime() % 2.4
    const k = Math.min(1, t / 0.55)
    if (arrow.current) { arrow.current.position.set(2.2 - k * 2.15, 1.2 - k * 1.15, 0.25); arrow.current.rotation.z = 0.55 }
    if (board.current) board.current.rotation.z = t > 0.55 && t < 0.9 ? Math.sin((t - 0.55) * 40) * 0.05 : 0
  })
  return (
    <>
      <group ref={board} rotation={[0, -0.2, 0]}>
        {[[1.05, WHITE], [0.8, RED], [0.55, WHITE], [0.3, RED]].map(([r, c], i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, i * 0.05]}><cylinderGeometry args={[r as number, r as number, 0.12, 48]} /><M c={c as string} /></mesh>
        ))}
      </group>
      <group ref={arrow}>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0.55, 0, 0]}><cylinderGeometry args={[0.035, 0.035, 1.1, 12]} /><M c={INK} /></mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.05, 0, 0]}><coneGeometry args={[0.09, 0.25, 16]} /><M c={INK} /></mesh>
        <mesh position={[1.05, 0.08, 0]} rotation={[0, 0, 0.6]}><boxGeometry args={[0.2, 0.04, 0.12]} /><M c={RED} /></mesh>
        <mesh position={[1.05, -0.08, 0]} rotation={[0, 0, -0.6]}><boxGeometry args={[0.2, 0.04, 0.12]} /><M c={RED} /></mesh>
      </group>
    </>
  )
}

function Brand() {
  const fan = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (reduced() || !fan.current) return
    const k = (Math.sin(clock.getElapsedTime() * 1.6) + 1) / 2
    fan.current.children.forEach((c, i) => { c.rotation.z = (i - 1.5) * 0.32 * (0.3 + k * 0.7) })
  })
  return (
    <>
      <group ref={fan} position={[-0.2, -0.9, 0]}>
        {[RED, INK, PINK, WHITE].map((c, i) => (
          <group key={i}><RoundedBox args={[0.5, 1.8, 0.06]} radius={0.08} position={[0, 0.9, i * 0.07]}><M c={c} /></RoundedBox></group>
        ))}
      </group>
      <Float speed={reduced() ? 0 : 3} rotationIntensity={0.4} floatIntensity={0.6}>
        <group position={[0.95, 0.15, 0.4]} rotation={[0, 0, -0.7]}>
          <mesh><cylinderGeometry args={[0.07, 0.07, 1.3, 6]} /><M c={RED} /></mesh>
          <mesh position={[0, -0.75, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.07, 0.2, 6]} /><M c={SKIN} /></mesh>
          <mesh position={[0, 0.7, 0]}><cylinderGeometry args={[0.072, 0.072, 0.12, 12]} /><M c={INK} /></mesh>
        </group>
      </Float>
    </>
  )
}

function Web() {
  const blocks = useRef<THREE.Group>(null)
  const cursor = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (reduced()) return
    const t = clock.getElapsedTime() % 3.2
    blocks.current?.children.forEach((c, i) => { const k = THREE.MathUtils.clamp((t - i * 0.25) / 0.35, 0, 1); c.scale.x = k; c.visible = k > 0.01 })
    if (cursor.current) { const k = THREE.MathUtils.clamp((t - 1.3) / 0.6, 0, 1); cursor.current.position.set(1.1 - k * 0.75, -0.9 + k * 0.45, 0.3); cursor.current.scale.setScalar(t > 2 && t < 2.2 ? 0.8 : 1) }
  })
  return (
    <group rotation={[0, -0.15, 0]}>
      <RoundedBox args={[2.4, 1.7, 0.1]} radius={0.1}><M c={WHITE} /></RoundedBox>
      <RoundedBox args={[2.4, 0.25, 0.12]} radius={0.08} position={[0, 0.72, 0.01]}><M c={INK} /></RoundedBox>
      {[-0.95, -0.78, -0.61].map((x, i) => <mesh key={i} position={[x, 0.72, 0.08]}><sphereGeometry args={[0.04, 12, 12]} /><M c={i === 0 ? RED : WHITE} /></mesh>)}
      <group ref={blocks} position={[0, 0, 0.07]}>
        <RoundedBox args={[1.9, 0.32, 0.04]} radius={0.04} position={[0, 0.3, 0]}><M c={PINK} /></RoundedBox>
        <RoundedBox args={[1.2, 0.12, 0.04]} radius={0.03} position={[-0.35, -0.02, 0]}><M c={INK} /></RoundedBox>
        <RoundedBox args={[1.2, 0.12, 0.04]} radius={0.03} position={[-0.35, -0.22, 0]}><M c={PINK} /></RoundedBox>
        <RoundedBox args={[0.7, 0.24, 0.05]} radius={0.1} position={[-0.6, -0.5, 0]}><M c={RED} /></RoundedBox>
      </group>
      <group ref={cursor}>
        <mesh rotation={[0, 0, 0.5]}><coneGeometry args={[0.12, 0.3, 3]} /><M c={INK} /></mesh>
      </group>
      <Float speed={reduced() ? 0 : 2} floatIntensity={0.8}>
        <group position={[1.15, 0.6, 0.4]}>
          <mesh><sphereGeometry args={[0.28, 24, 24]} /><M c="#25D366" /></mesh>
          <mesh position={[-0.18, -0.2, 0]} rotation={[0, 0, 0.8]}><coneGeometry args={[0.08, 0.16, 3]} /><M c="#25D366" /></mesh>
        </group>
      </Float>
    </group>
  )
}

function Video() {
  const top = useRef<THREE.Group>(null)
  const play = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (reduced()) return
    const t = clock.getElapsedTime() % 2
    if (top.current) top.current.rotation.z = t < 0.25 ? 0.5 - (t / 0.25) * 0.5 : t < 1.2 ? 0 : Math.min(0.5, (t - 1.2) * 0.8)
    if (play.current) play.current.scale.setScalar(t > 0.25 && t < 0.6 ? 1.15 : 1)
  })
  return (
    <group position={[-0.25, -0.1, 0]} rotation={[0.1, 0.3, 0]}>
      <RoundedBox args={[1.6, 1.05, 0.18]} radius={0.06}><M c={INK} /></RoundedBox>
      <group ref={top} position={[-0.8, 0.6, 0]}>
        <group position={[0.8, 0.1, 0]}>
          <RoundedBox args={[1.6, 0.2, 0.18]} radius={0.04}><M c={WHITE} /></RoundedBox>
          {[-0.55, -0.15, 0.25, 0.65].map(x => <mesh key={x} position={[x, 0, 0.1]} rotation={[0, 0, 0.6]}><boxGeometry args={[0.1, 0.3, 0.02]} /><M c={INK} /></mesh>)}
        </group>
      </group>
      <group ref={play} position={[0, -0.05, 0.12]}>
        <mesh rotation={[Math.PI / 2, 0, -Math.PI / 2]}><cylinderGeometry args={[0.25, 0.25, 0.06, 3]} /><M c={RED} e={0.25} /></mesh>
      </group>
      <Float speed={reduced() ? 0 : 2.5} floatIntensity={1}>
        <group position={[1.35, 0.55, 0.3]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.25, 0.08, 12, 32]} /><M c={RED} /></mesh>
        </group>
      </Float>
    </group>
  )
}

function Robot() {
  const eyes = useRef<THREE.Group>(null)
  const light = useRef<THREE.MeshStandardMaterial>(null)
  const orbit = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (reduced()) return
    if (eyes.current) eyes.current.scale.y = Math.sin(t * 1.7) > 0.97 ? 0.15 : 1
    if (light.current) light.current.emissiveIntensity = 0.4 + (Math.sin(t * 5) + 1) * 0.6
    if (orbit.current) orbit.current.rotation.y = t * 0.9
  })
  return (
    <>
      <RoundedBox args={[1.2, 0.95, 0.9]} radius={0.22} smoothness={5}><M c={WHITE} /></RoundedBox>
      <RoundedBox args={[0.95, 0.5, 0.05]} radius={0.12} position={[0, 0.02, 0.45]}><M c={INK} /></RoundedBox>
      <group ref={eyes} position={[0, 0.04, 0.49]}>
        <mesh position={[-0.2, 0, 0]}><sphereGeometry args={[0.08, 16, 16]} /><M c={RED} e={0.8} /></mesh>
        <mesh position={[0.2, 0, 0]}><sphereGeometry args={[0.08, 16, 16]} /><M c={RED} e={0.8} /></mesh>
      </group>
      <mesh position={[0, 0.6, 0]}><cylinderGeometry args={[0.03, 0.03, 0.3, 8]} /><M c={INK} /></mesh>
      <mesh position={[0, 0.8, 0]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial ref={light} color={RED} emissive={RED} emissiveIntensity={1} /></mesh>
      <group ref={orbit}>
        {[0, 1, 2].map(i => {
          const a = (i / 3) * Math.PI * 2
          return (
            <group key={i} position={[Math.cos(a) * 1.35, -0.1 + i * 0.15, Math.sin(a) * 1.35]}>
              <RoundedBox args={[0.42, 0.28, 0.08]} radius={0.08}><M c={i === 1 ? RED : WHITE} /></RoundedBox>
            </group>
          )
        })}
      </group>
    </>
  )
}


/* creator management: a ring light around a phone on a tripod, hearts rising from the live post */
function Creator() {
  const ring = useRef<THREE.MeshStandardMaterial>(null)
  const hearts = useRef<THREE.Group>(null)
  const rec = useRef<THREE.MeshStandardMaterial>(null)
  useFrame(({ clock }) => {
    if (reduced()) return
    const t = clock.getElapsedTime()
    if (ring.current) ring.current.emissiveIntensity = 1.1 + Math.sin(t * 2) * 0.25
    if (rec.current) rec.current.emissiveIntensity = Math.sin(t * 6) > 0 ? 1.4 : 0.1
    hearts.current?.children.forEach((c, i) => {
      const k = (t * 0.45 + i / 4) % 1
      c.position.set(1.15 + Math.sin(k * 7 + i) * 0.18, -0.2 + k * 2.1, 0.2)
      c.scale.setScalar(Math.sin(k * Math.PI) * 0.8)
    })
  })
  return (
    <group position={[-0.15, 0.1, 0]}>
      {/* ring light */}
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[1.25, 0.09, 20, 80]} />
        <meshStandardMaterial ref={ring} color="#FFF4E0" emissive="#FFE2B0" emissiveIntensity={1.1} roughness={0.3} />
      </mesh>
      {/* phone in the middle, recording */}
      <group scale={0.62} rotation={[0, 0.15, 0]}>
        <RoundedBox args={[1.1, 2.1, 0.14]} radius={0.12} smoothness={5}><M c={INK} /></RoundedBox>
        <RoundedBox args={[0.96, 1.9, 0.02]} radius={0.06} position={[0, 0, 0.075]}><M c={PINK} r={0.5} /></RoundedBox>
        <mesh position={[0, 0.25, 0.1]}><sphereGeometry args={[0.28, 24, 24]} /><M c={SKIN} /></mesh>
        <mesh position={[0, -0.35, 0.1]}><capsuleGeometry args={[0.24, 0.3, 8, 16]} /><M c={RED} /></mesh>
        <mesh position={[0.32, 0.78, 0.1]}><sphereGeometry args={[0.07, 16, 16]} /><meshStandardMaterial ref={rec} color={RED} emissive={RED} emissiveIntensity={1} /></mesh>
      </group>
      {/* tripod */}
      <mesh position={[0, -1.05, 0]}><cylinderGeometry args={[0.035, 0.035, 0.9, 10]} /><M c={INK} /></mesh>
      {[0, 1, 2].map(i => {
        const a = (i / 3) * Math.PI * 2
        // tops meet under the pole, feet splay out
        return <mesh key={i} position={[Math.cos(a) * 0.19, -1.8, Math.sin(a) * 0.19]} rotation={[-Math.sin(a) * 0.4, 0, Math.cos(a) * 0.4]}><cylinderGeometry args={[0.03, 0.03, 0.75, 8]} /><M c={INK} /></mesh>
      })}
      <group ref={hearts}>{[0, 1, 2, 3].map(i => <Heart key={i} />)}</group>
    </group>
  )
}

const SERVICE_SCENES: Record<string, () => React.JSX.Element> = {
  'svc-social': Social, 'svc-ads': Ads, 'svc-brand': Brand, 'svc-web': Web, 'svc-video': Video, 'svc-ai': Robot, 'svc-creator': Creator,
}
export function ServiceView({ art, hot }: { art: string; hot: boolean }) {
  const Scene = SERVICE_SCENES[art]
  return (
    <View className="absolute inset-0">
      <Stage hot={hot} z={art === 'svc-ai' ? 4.3 : art === 'svc-creator' ? 4.8 : 5} fit={art === 'svc-creator' ? 3.5 : undefined}><Scene /></Stage>
    </View>
  )
}

/* ---------- pricing: the scene grows with the plan ---------- */
function Spin({ children, speed = 0.6 }: { children: React.ReactNode; speed?: number }) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => { if (g.current && !reduced()) g.current.rotation.y += dt * speed })
  return <group ref={g}>{children}</group>
}
function Starter() {
  return (
    <Float speed={reduced() ? 0 : 2} rotationIntensity={0.3} floatIntensity={0.6}>
      <Phone screen={WHITE} rotation={[0, 0.3, 0]} scale={0.85} />
      <Heart position={[0, 0.1, 0.2]} scale={0.9} />
    </Float>
  )
}
function Growth() {
  return (
    <>
      <Phone screen={WHITE} position={[-0.5, 0, 0]} rotation={[0, 0.35, 0]} scale={0.8} />
      <Heart position={[-0.5, 0.15, 0.2]} scale={0.7} />
      <Float speed={reduced() ? 0 : 2.4} floatIntensity={0.8}>
        <group position={[0.75, 0.25, 0.3]} rotation={[0, -0.4, 0]}>
          <RoundedBox args={[0.9, 0.65, 0.2]} radius={0.16}><M c={RED} /></RoundedBox>
          <mesh position={[0.03, 0, 0.11]} rotation={[Math.PI / 2, 0, -Math.PI / 2]}><cylinderGeometry args={[0.18, 0.18, 0.05, 3]} /><M c={WHITE} /></mesh>
        </group>
      </Float>
      <Float speed={reduced() ? 0 : 3} floatIntensity={1}>
        <group position={[0.7, -0.7, 0.2]} rotation={[0.2, 0.4, 0.3]} scale={0.6}>
          <mesh rotation={[0, 0, -Math.PI / 2]}><cylinderGeometry args={[0.5, 0.18, 0.95, 32, 1, true]} /><meshStandardMaterial color={INK} side={THREE.DoubleSide} /></mesh>
        </group>
      </Float>
    </>
  )
}
function Pro() {
  const rocket = useRef<THREE.Group>(null)
  const flame = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (reduced()) return
    const t = clock.getElapsedTime()
    if (rocket.current) rocket.current.position.y = Math.sin(t * 2) * 0.12
    if (flame.current) flame.current.scale.set(1, 0.8 + Math.random() * 0.5, 1)
  })
  return (
    <>
      <group ref={rocket} rotation={[0, 0, -0.5]}>
        <mesh><capsuleGeometry args={[0.32, 0.9, 12, 24]} /><M c={WHITE} /></mesh>
        <mesh position={[0, 0.75, 0]}><coneGeometry args={[0.32, 0.45, 24]} /><M c={RED} /></mesh>
        <mesh position={[0, 0.15, 0.3]}><sphereGeometry args={[0.13, 20, 20]} /><M c={INK} r={0.1} /></mesh>
        {[0, 1, 2].map(i => (
          <mesh key={i} position={[Math.cos(i * 2.09) * 0.32, -0.5, Math.sin(i * 2.09) * 0.32]} rotation={[0, -i * 2.09, 0]}><boxGeometry args={[0.08, 0.4, 0.3]} /><M c={RED} /></mesh>
        ))}
        <mesh ref={flame} position={[0, -0.95, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.2, 0.55, 16]} /><meshStandardMaterial color="#FFB000" emissive="#FF5A00" emissiveIntensity={1.2} /></mesh>
      </group>
      <Spin speed={0.8}>
        {[0, 1, 2, 3].map(i => {
          const a = (i / 4) * Math.PI * 2
          return (
            <group key={i} position={[Math.cos(a) * 1.35, Math.sin(i) * 0.3, Math.sin(a) * 1.35]}>
              {i % 2 ? <Heart scale={0.55} /> : <RoundedBox args={[0.32, 0.32, 0.1]} radius={0.08}><M c={i ? INK : RED} /></RoundedBox>}
            </group>
          )
        })}
      </Spin>
    </>
  )
}
const PLAN_SCENES = [Starter, Growth, Pro]
export function PlanView({ index, hot }: { index: number; hot: boolean }) {
  const Scene = PLAN_SCENES[index]
  return (
    <View className="absolute inset-0">
      <Stage hot={hot} z={index === 2 ? 4.4 : 3.9}><Scene /></Stage>
    </View>
  )
}

/* ---------- live events: one object per event ---------- */
function Trophy() {
  return (
    <Spin speed={0.7}>
      <group position={[0, -0.1, 0]}>
        <mesh position={[0, 0.45, 0]}><cylinderGeometry args={[0.55, 0.28, 0.8, 40, 1, true]} /><meshStandardMaterial color="#F5B800" metalness={0.6} roughness={0.25} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, 0.05, 0]}><sphereGeometry args={[0.28, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /><meshStandardMaterial color="#F5B800" metalness={0.6} roughness={0.25} /></mesh>
        {[-1, 1].map(d => <mesh key={d} position={[d * 0.58, 0.5, 0]} rotation={[0, 0, d * 0.2]}><torusGeometry args={[0.2, 0.05, 12, 24, Math.PI * 1.2]} /><meshStandardMaterial color="#F5B800" metalness={0.6} roughness={0.25} /></mesh>)}
        <mesh position={[0, -0.35, 0]}><cylinderGeometry args={[0.08, 0.08, 0.5, 12]} /><meshStandardMaterial color="#F5B800" metalness={0.6} roughness={0.25} /></mesh>
        <RoundedBox args={[0.8, 0.22, 0.5]} radius={0.05} position={[0, -0.7, 0]}><M c={INK} /></RoundedBox>
        <RoundedBox args={[0.3, 0.1, 0.02]} radius={0.02} position={[0, -0.7, 0.26]}><M c={RED} /></RoundedBox>
      </group>
    </Spin>
  )
}
function Shop() {
  const sign = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (sign.current && !reduced()) sign.current.rotation.z = Math.sin(clock.getElapsedTime() * 2.2) * 0.12 })
  return (
    <group rotation={[0.1, -0.4, 0]}>
      <RoundedBox args={[1.6, 1.1, 1]} radius={0.06} position={[0, -0.35, 0]}><M c={WHITE} /></RoundedBox>
      {[-0.6, -0.2, 0.2, 0.6].map((x, i) => <RoundedBox key={x} args={[0.4, 0.14, 1.15]} radius={0.05} position={[x, 0.32, 0.08]} rotation={[0.25, 0, 0]}><M c={i % 2 ? WHITE : RED} /></RoundedBox>)}
      <RoundedBox args={[0.45, 0.7, 0.04]} radius={0.04} position={[0.35, -0.55, 0.51]}><M c={INK} /></RoundedBox>
      <RoundedBox args={[0.5, 0.4, 0.04]} radius={0.04} position={[-0.35, -0.4, 0.51]}><M c={PINK} /></RoundedBox>
      <group ref={sign} position={[-0.95, 0.15, 0.4]}>
        <mesh position={[0, -0.3, 0]}><sphereGeometry args={[0.22, 24, 24]} /><M c="#25D366" /></mesh>
        <Heart position={[0, -0.3, 0.2]} scale={0.45} />
      </group>
    </group>
  )
}
function StudioMic() {
  const waves = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (reduced()) return
    const t = clock.getElapsedTime()
    waves.current?.children.forEach((c, i) => { const k = (t * 0.8 + i / 3) % 1; c.scale.setScalar(0.6 + k * 0.9); ((c as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = 1 - k })
  })
  return (
    <group rotation={[0, -0.3, -0.15]}>
      <mesh position={[0, 0.45, 0]}><capsuleGeometry args={[0.32, 0.45, 12, 24]} /><M c={INK} r={0.55} /></mesh>
      {[-0.1, 0.1, 0.3].map(y => <mesh key={y} position={[0, 0.45 + y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.33, 0.02, 8, 32]} /><M c="#8a8486" /></mesh>)}
      <mesh position={[0, -0.05, 0]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.42, 0.04, 10, 32, Math.PI]} /><M c={RED} /></mesh>
      <mesh position={[0, -0.6, 0]}><cylinderGeometry args={[0.05, 0.05, 0.75, 12]} /><M c={INK} /></mesh>
      <mesh position={[0, -1, 0]}><cylinderGeometry args={[0.45, 0.5, 0.1, 32]} /><M c={INK} /></mesh>
      <group ref={waves} position={[0, 0.45, 0]}>
        {[0, 1, 2].map(i => <mesh key={i} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.75, 0.025, 8, 48, Math.PI * 0.6]} /><meshStandardMaterial color={RED} transparent opacity={0.8} /></mesh>)}
      </group>
    </group>
  )
}
function Dub() {
  const bars = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (reduced()) return
    const t = clock.getElapsedTime()
    bars.current?.children.forEach((c, i) => { c.scale.y = 0.4 + Math.abs(Math.sin(t * 6 + i * 0.9)) * 1.1 })
  })
  return (
    <>
      <Float speed={reduced() ? 0 : 2} floatIntensity={0.6}>
        <group position={[-0.55, 0.45, 0]} rotation={[0, 0.3, 0]}>
          <RoundedBox args={[1.2, 0.75, 0.25]} radius={0.2}><M c={RED} /></RoundedBox>
          <mesh position={[0.3, -0.45, 0]} rotation={[0, 0, -0.5]}><coneGeometry args={[0.13, 0.28, 3]} /><M c={RED} /></mesh>
          <group ref={bars} position={[0, 0, 0.14]}>
            {[-0.36, -0.18, 0, 0.18, 0.36].map(x => <RoundedBox key={x} args={[0.08, 0.32, 0.04]} radius={0.03} position={[x, 0, 0]}><M c={WHITE} /></RoundedBox>)}
          </group>
        </group>
      </Float>
      <Float speed={reduced() ? 0 : 2.6} floatIntensity={0.7}>
        <group position={[0.6, -0.45, 0.2]} rotation={[0, -0.3, 0]}>
          <RoundedBox args={[1.05, 0.65, 0.25]} radius={0.2}><M c={WHITE} /></RoundedBox>
          <mesh position={[-0.28, -0.4, 0]} rotation={[0, 0, 0.5]}><coneGeometry args={[0.12, 0.26, 3]} /><M c={WHITE} /></mesh>
          {[-0.24, 0, 0.24].map(x => <mesh key={x} position={[x, 0, 0.14]}><sphereGeometry args={[0.07, 16, 16]} /><M c={INK} /></mesh>)}
        </group>
      </Float>
    </>
  )
}
const EVENT_SCENES = { trophy: Trophy, shop: Shop, studio: StudioMic, dub: Dub }
export function EventView({ icon, hot }: { icon: keyof typeof EVENT_SCENES; hot: boolean }) {
  const Scene = EVENT_SCENES[icon]
  return (
    <View className="absolute inset-0">
      <Stage hot={hot} z={icon === 'shop' ? 6.2 : 5.8}><Scene /></Stage>
    </View>
  )
}
