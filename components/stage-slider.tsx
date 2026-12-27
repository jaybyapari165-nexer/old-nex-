"use client"

import { useEffect, useRef } from "react"

type Stage = { id: string; stage: string; note: string }

/**
 * Desktop: the nine stage cards slide sideways as you scroll down the page.
 * Phones and reduced motion: a plain grid.
 */
export function StageSlider({ stages }: { stages: readonly Stage[] }) {
  const outer = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLOListElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const o = outer.current
    const t = track.current
    if (!o || !t) return
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)")
    let raf = 0

    const update = () => {
      raf = 0
      if (!mq.matches) {
        t.style.transform = ""
        return
      }
      const r = o.getBoundingClientRect()
      const range = r.height - window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / Math.max(range, 1)))
      const max = t.scrollWidth - t.parentElement!.clientWidth
      t.style.transform = `translate3d(${(-p * Math.max(max, 0)).toFixed(1)}px,0,0)`
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(3)})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    mq.addEventListener("change", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      mq.removeEventListener("change", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const card = (s: Stage, i: number) => (
    <li
      key={s.id}
      className={`rounded-xl border p-5 ${i === stages.length - 1 ? "border-brand bg-brand-tint" : "border-line bg-paper"}`}
    >
      <span className="font-mono text-xs text-brand-deep">{s.id}</span>
      <h3 className="mt-2 text-lg font-semibold">{s.stage}</h3>
      <p className="mt-1 text-ink-2">{s.note}</p>
    </li>
  )

  return (
    <>
      {/* Phones and tablets: grid */}
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:hidden">{stages.map(card)}</ol>

      {/* Desktop: sticky stage that slides sideways while you scroll */}
      <div ref={outer} className="relative mt-4 hidden h-[230vh] lg:block motion-reduce:hidden">
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden">
          <div className="overflow-hidden">
            <ol ref={track} className="flex w-max gap-5 will-change-transform [&>li]:w-[clamp(15rem,22vw,21rem)] [&>li]:shrink-0">
              {stages.map(card)}
            </ol>
          </div>
          <div className="mt-10 h-1 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
            <div ref={bar} className="h-full origin-left scale-x-0 rounded-full bg-brand" />
          </div>
        </div>
      </div>
      <ol className="mt-12 hidden gap-4 motion-reduce:grid motion-reduce:lg:grid-cols-3">{stages.map(card)}</ol>
    </>
  )
}
