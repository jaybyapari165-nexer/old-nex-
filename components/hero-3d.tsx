"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { RoundedBox } from "@react-three/drei"
import * as THREE from "three"

const INK = "#1f3d55"
const BLUE = "#3d82ba"
const PAPER = "#ffffff"

function Lines({ z, widths, y0 }: { z: number; widths: number[]; y0: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <mesh key={i} position={[-1.2 + w / 2 + 0.2, y0 - i * 0.28, z]}>
          <boxGeometry args={[w, 0.07, 0.012]} />
          <meshStandardMaterial color={i === 0 ? INK : "#a9bccb"} roughness={0.8} />
        </mesh>
      ))}
    </>
  )
}

function Sheet({
  position,
  rotation,
  color = PAPER,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
  color?: string
}) {
  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[2.4, 3.1, 0.06]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.02} />
      </RoundedBox>
    </group>
  )
}

function Corner() {
  const geo = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.lineTo(-0.65, 0)
    s.lineTo(0, -0.65)
    s.closePath()
    return new THREE.ShapeGeometry(s)
  }, [])
  return (
    <mesh geometry={geo} position={[1.2, 1.55, 0.034]}>
      <meshStandardMaterial color={BLUE} roughness={0.6} />
    </mesh>
  )
}

function Stamp() {
  return (
    <group position={[0.65, -0.85, 0.09]}>
      <mesh>
        <torusGeometry args={[0.46, 0.065, 16, 48]} />
        <meshStandardMaterial color={BLUE} roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[-0.115, -0.075, 0]} rotation={[0, 0, -2.43]}>
        <boxGeometry args={[0.12, 0.22, 0.06]} />
        <meshStandardMaterial color={BLUE} roughness={0.4} />
      </mesh>
      <mesh position={[0.075, 0, 0]} rotation={[0, 0, -0.695]}>
        <boxGeometry args={[0.12, 0.42, 0.06]} />
        <meshStandardMaterial color={BLUE} roughness={0.4} />
      </mesh>
    </group>
  )
}

function Scene({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const back1 = useRef<THREE.Group>(null)
  const back2 = useRef<THREE.Group>(null)
  const front = useRef<THREE.Group>(null)

  useFrame((state) => {
    const g = group.current
    if (!g) return
    if (!animate) {
      g.rotation.set(-0.12, -0.5, 0.04)
      return
    }
    const t = state.clock.elapsedTime
    // Scroll: the sheets slide apart and the file turns as you move down the page
    const p = Math.min(1, Math.max(0, window.scrollY / 520))
    const tx = -0.5 + Math.sin(t * 0.35) * 0.1 + state.pointer.x * 0.4 - p * 0.55
    const ty = -0.12 + Math.cos(t * 0.3) * 0.04 - state.pointer.y * 0.25 + p * 0.15
    g.rotation.y += (tx - g.rotation.y) * 0.08
    g.rotation.x += (ty - g.rotation.x) * 0.08
    g.position.y = Math.sin(t * 0.8) * 0.08 + p * 0.25
    if (back1.current) back1.current.position.x += (-0.55 - p * 1.3 - back1.current.position.x) * 0.08
    if (back2.current) back2.current.position.x += (-0.25 - p * 0.65 - back2.current.position.x) * 0.08
    if (front.current) front.current.position.z += (p * 0.5 - front.current.position.z) * 0.08
  })

  return (
    <group ref={group} scale={0.86}>
      <group ref={back1} position={[-0.55, -0.35, -0.5]}>
        <Sheet position={[0, 0, 0]} rotation={[0, 0, 0.1]} color="#2f6fa3" />
      </group>
      <group ref={back2} position={[-0.25, -0.18, -0.25]}>
        <Sheet position={[0, 0, 0]} rotation={[0, 0, 0.05]} color="#24465f" />
      </group>
      <group ref={front}>
        <Sheet position={[0, 0, 0]} rotation={[0, 0, 0]} />
        <Lines z={0.04} widths={[1.5, 1.9, 1.7, 1.2]} y0={0.95} />
        <Corner />
        <Stamp />
      </group>
    </group>
  )
}

export default function Hero3D() {
  const [ready, setReady] = useState(false)
  const [animate, setAnimate] = useState(true)

  useEffect(() => {
    try {
      const c = document.createElement("canvas")
      setReady(!!(c.getContext("webgl2") || c.getContext("webgl")))
    } catch {
      setReady(false)
    }
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  if (!ready) return null

  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7], fov: 34 }}
        gl={{ antialias: true, alpha: true }}
      >
        <hemisphereLight args={["#ffffff", "#7aa6c9", 1.1]} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <directionalLight position={[-4, -2, 2]} intensity={0.6} color="#9cc8ec" />
        <Scene animate={animate} />
      </Canvas>
    </div>
  )
}
