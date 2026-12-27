"use client"

import dynamic from "next/dynamic"
import type { SceneKind } from "@/components/section-scene"

const SectionScene = dynamic(() => import("@/components/section-scene"), { ssr: false })

export function SceneLazy({ kind, className }: { kind: SceneKind; className?: string }) {
  return <SectionScene kind={kind} className={className} />
}
