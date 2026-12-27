"use client"

import dynamic from "next/dynamic"

const Hero3D = dynamic(() => import("@/components/hero-3d"), { ssr: false })

export function Hero3DLazy() {
  return <Hero3D />
}
