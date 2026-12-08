import { useMemo } from 'react'
import * as THREE from 'three'
import { RED, type GroupProps } from './brand'

function heartGeometry() {
  const s = new THREE.Shape()
  s.moveTo(5, 5); s.bezierCurveTo(5, 5, 4, 0, 0, 0); s.bezierCurveTo(-6, 0, -6, 7, -6, 7)
  s.bezierCurveTo(-6, 11, -3, 15.4, 5, 19); s.bezierCurveTo(12, 15.4, 16, 11, 16, 7)
  s.bezierCurveTo(16, 7, 16, 0, 10, 0); s.bezierCurveTo(7, 0, 5, 5, 5, 5)
  const g = new THREE.ExtrudeGeometry(s, { depth: 4, bevelEnabled: true, bevelSegments: 6, bevelSize: 1.6, bevelThickness: 1.6, curveSegments: 24 })
  g.center()
  return g
}

/** an extruded red heart; size scales the shape, group props place it */
export function Heart({ size = 0.045, ...props }: GroupProps & { size?: number }) {
  const geo = useMemo(() => heartGeometry(), [])
  return (
    <group {...props}>
      <mesh geometry={geo} scale={size} rotation={[0, 0, Math.PI]}>
        <meshStandardMaterial color={RED} roughness={0.25} metalness={0.05} />
      </mesh>
    </group>
  )
}
