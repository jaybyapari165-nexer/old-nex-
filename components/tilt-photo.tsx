"use client"

import Image from "next/image"
import { useRef } from "react"

/** A photo card that tilts in 3D toward the pointer. Static for reduced motion and touch. */
export function TiltPhoto({
  src,
  alt,
  caption,
  sizes,
  className = "",
  ratio = "aspect-[4/3]",
}: {
  src: string
  alt: string
  caption: string
  sizes: string
  className?: string
  ratio?: string
}) {
  const card = useRef<HTMLDivElement>(null)

  function move(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const el = card.current
    if (!el) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translateZ(0)`
  }

  function leave() {
    if (card.current) card.current.style.transform = "rotateY(0deg) rotateX(0deg)"
  }

  return (
    <figure className={className} style={{ perspective: "1000px" }} data-reveal="up">
      <div
        onPointerMove={move}
        onPointerLeave={leave}
        className="rounded-2xl"
      >
        <div
          ref={card}
          className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_22px_40px_-22px_rgba(20,48,74,0.55)] transition-transform duration-200 ease-out will-change-transform"
        >
          <div className={`relative w-full ${ratio}`}>
            <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-ink-3">{caption}</figcaption>
    </figure>
  )
}
