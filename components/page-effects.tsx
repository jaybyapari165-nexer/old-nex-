"use client"

import { useEffect } from "react"

/**
 * Cursor and scroll behaviour for the whole page, driven by data attributes:
 *   data-tilt              card leans toward the mouse pointer
 *   data-reveal="up|left|right"   slides in when scrolled into view
 * Nothing is hidden until this script runs, so the page still works without JavaScript.
 */
export function PageEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // ---- Cursor tilt (mouse only)
    let tilted: HTMLElement | null = null
    const onMove = (e: PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-tilt]") ?? null
      if (tilted && tilted !== el) tilted.style.transform = ""
      tilted = el
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(900px) rotateY(${(x * 9).toFixed(2)}deg) rotateX(${(-y * 9).toFixed(2)}deg) translateY(-2px)`
    }
    const onLeave = () => {
      if (tilted) tilted.style.transform = ""
      tilted = null
    }
    document.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)

    // ---- Slide in on scroll
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    let io: IntersectionObserver | undefined
    if (!reduce) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return
            const el = en.target as HTMLElement
            io?.unobserve(el)
            requestAnimationFrame(() => {
              el.classList.add("reveal-in")
              el.classList.remove("reveal-pre")
              const done = () => el.classList.remove("reveal-in")
              el.addEventListener("transitionend", done, { once: true })
              window.setTimeout(done, 1400)
            })
          })
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      )
      targets.forEach((el, i) => {
        const r = el.getBoundingClientRect()
        if (r.top < window.innerHeight * 0.9) return // already on screen: leave visible
        const dir = el.dataset.reveal
        el.style.setProperty("--rx", dir === "left" ? "-48px" : dir === "right" ? "48px" : "0px")
        el.style.setProperty("--ry", dir === "up" ? "36px" : "0px")
        el.style.setProperty("--rd", `${(i % 4) * 70}ms`)
        el.classList.add("reveal-pre")
        io!.observe(el)
      })
    }

    return () => {
      document.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
      io?.disconnect()
    }
  }, [])

  return null
}
