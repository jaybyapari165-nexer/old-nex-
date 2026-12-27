"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { RoundedBox } from "@react-three/drei"
import * as THREE from "three"

const INK = "#1f3d55"
const BLUE = "#3d82ba"
const MID = "#2f6fa3"

export type SceneKind = "plans" | "gem" | "envelope"

const ease = (g: number) => 1 - Math.pow(1 - g, 3)

/** Five slabs that rise tier by tier, like the five plans. */
function Plans({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const slabs = useRef<(THREE.Group | null)[]>([])
  const grow = useRef(animate ? 0 : 1)
  const colors = useMemo(
    () => [0, 1, 2, 3, 4].map((i) => new THREE.Color(INK).lerp(new THREE.Color(BLUE), i / 4)),
    [],
  )

  useFrame((state, dt) => {
    grow.current = Math.min(1.6, grow.current + (animate ? dt * 0.9 : 10))
    slabs.current.forEach((m, i) => {
      if (!m) return
      const g = Math.min(1, Math.max(0, grow.current - i * 0.12))
      m.scale.y = Math.max(0.001, ease(g))
    })
    const g = group.current
    if (!g) return
    const px = animate ? state.pointer.x : 0
    const py = animate ? state.pointer.y : 0
    g.rotation.y += (-0.45 + px * 0.4 - g.rotation.y) * 0.08
    g.rotation.x += (0.12 - py * 0.15 - g.rotation.x) * 0.08
  })

  return (
    <group ref={group} position={[0, -0.9, 0]}>
      {[0, 1, 2, 3, 4].map((i) => {
        const h = 0.8 + i * 0.55
        return (
          <group
            key={i}
            ref={(el) => {
              slabs.current[i] = el
            }}
            position={[(i - 2) * 0.95, 0, 0]}
          >
            <group position={[0, h / 2, 0]} scale={[1, 1, 1]}>
              <RoundedBox args={[0.72, h, 0.5]} radius={0.05} smoothness={4}>
                <meshStandardMaterial color={colors[i]} roughness={0.55} metalness={0.05} />
              </RoundedBox>
              <mesh position={[0, h / 2 + 0.015, 0]}>
                <boxGeometry args={[0.72, 0.03, 0.5]} />
                <meshStandardMaterial color="#ffffff" roughness={0.6} />
              </mesh>
            </group>
          </group>
        )
      })}
    </group>
  )
}

/** A small stack of parcels, for GeM catalogue items. */
function Parcels({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const boxes: [number, number, number][] = [
    [-1.1, -0.45, 0],
    [0, -0.45, 0],
    [1.1, -0.45, 0],
    [-0.55, 0.4, 0.05],
    [0.55, 0.4, -0.05],
    [0, 1.25, 0],
  ]

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const t = animate ? state.clock.elapsedTime : 0
    const px = animate ? state.pointer.x : 0
    const py = animate ? state.pointer.y : 0
    g.rotation.y += (-0.5 + Math.sin(t * 0.4) * 0.18 + px * 0.5 - g.rotation.y) * 0.07
    g.rotation.x += (0.18 - py * 0.2 - g.rotation.x) * 0.07
  })

  return (
    <group ref={group} position={[0, -0.25, 0]} scale={0.95}>
      {boxes.map((p, i) => (
        <group key={i} position={p}>
          <RoundedBox args={[1, 0.8, 0.8]} radius={0.04} smoothness={3}>
            <meshStandardMaterial color="#e6eef5" roughness={0.75} />
          </RoundedBox>
          <mesh>
            <boxGeometry args={[0.16, 0.82, 0.82]} />
            <meshStandardMaterial color={i % 2 ? BLUE : MID} roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/** An envelope whose flap opens and lets a letter slide out. */
function Envelope({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const flap = useRef<THREE.Group>(null)
  const letter = useRef<THREE.Group>(null)
  const flapGeo = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-1.3, 0)
    s.lineTo(1.3, 0)
    s.lineTo(0, -0.95)
    s.closePath()
    return new THREE.ShapeGeometry(s)
  }, [])

  useFrame((state) => {
    const t = animate ? state.clock.elapsedTime : 1.6
    const open = animate ? (Math.sin(t * 0.9) + 1) / 2 : 0.85
    if (flap.current) flap.current.rotation.x = -open * 2.7
    if (letter.current) letter.current.position.y = -0.05 + open * 0.65
    const g = group.current
    if (!g) return
    const px = animate ? state.pointer.x : 0
    const py = animate ? state.pointer.y : 0
    g.rotation.y += (-0.3 + px * 0.45 - g.rotation.y) * 0.07
    g.rotation.x += (0.2 - py * 0.25 - g.rotation.x) * 0.07
  })

  return (
    <group ref={group} scale={1.2}>
      <RoundedBox args={[2.6, 1.7, 0.06]} radius={0.04} smoothness={3} position={[0, 0, -0.04]}>
        <meshStandardMaterial color="#c9dbe9" roughness={0.6} />
      </RoundedBox>
      <group ref={letter} position={[0, 0, -0.01]}>
        <RoundedBox args={[2.2, 1.45, 0.02]} radius={0.02} smoothness={3}>
          <meshStandardMaterial color="#ffffff" roughness={0.7} />
        </RoundedBox>
        {[0.35, 0.1, -0.15].map((y, i) => (
          <mesh key={y} position={[-0.2 + (i === 2 ? -0.25 : 0), y, 0.016]}>
            <boxGeometry args={[i === 2 ? 1 : 1.5, 0.07, 0.01]} />
            <meshStandardMaterial color={i === 0 ? INK : "#a9bccb"} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[2.6, 1.7, 0.02]} />
        <meshStandardMaterial color="#eef4f9" roughness={0.6} />
      </mesh>
      <group ref={flap} position={[0, 0.85, 0.045]}>
        <mesh geometry={flapGeo}>
          <meshStandardMaterial color={BLUE} roughness={0.55} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  )
}

export default function SectionScene({
  kind,
  className = "",
}: {
  kind: SceneKind
  className?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const [webgl, setWebgl] = useState(false)
  const [near, setNear] = useState(false)
  const [animate, setAnimate] = useState(true)

  useEffect(() => {
    try {
      const c = document.createElement("canvas")
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")))
    } catch {
      setWebgl(false)
    }
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  // Only keep a canvas alive while its section is on or near the screen.
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "240px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={box} className={className} aria-hidden="true">
      {webgl && near && (
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 34 }} gl={{ antialias: true, alpha: true }}>
          <hemisphereLight args={["#ffffff", "#7aa6c9", 1.1]} />
          <directionalLight position={[3, 4, 5]} intensity={2.2} />
          <directionalLight position={[-4, -2, 2]} intensity={0.6} color="#9cc8ec" />
          {kind === "plans" && <Plans animate={animate} />}
          {kind === "gem" && <Parcels animate={animate} />}
          {kind === "envelope" && <Envelope animate={animate} />}
        </Canvas>
      )}
    </div>
  )
}
