import { cn } from "@/lib/utils"

/** Original mark: a tender file with a folded corner and a stamped line. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("size-8 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 3h15l7 7v19H5z" fill="#1f3d55" />
      <path d="M20 3l7 7h-7z" fill="#3d82ba" />
      <path d="M10 17h12M10 21h12M10 25h7" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
    </svg>
  )
}

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={cn("text-xl font-semibold tracking-tight", light ? "text-white" : "text-ink")}>
          TenderNex
        </span>
        <span className={cn("mt-1 text-xs font-medium", light ? "text-white/70" : "text-ink-3")}>
          India
        </span>
      </span>
    </span>
  )
}
