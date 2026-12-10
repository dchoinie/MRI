import { ImageIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Stand-in for a photo MRI hasn't supplied yet. `label` says what photo belongs here,
 * matching the asset requests in docs/content-plan.md §5C.
 */
export function ImagePlaceholder({
  label,
  className,
  tone = "light",
}: {
  label: string
  className?: string
  tone?: "light" | "dark"
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-xl border-2 border-dashed",
        "bg-[repeating-linear-gradient(135deg,transparent_0_14px,var(--stripe)_14px_15px)]",
        tone === "light"
          ? "border-border bg-muted text-muted-foreground [--stripe:oklch(0_0_0/5%)]"
          : "border-ink-border bg-white/5 text-ink-muted [--stripe:oklch(1_0_0/6%)]",
        className
      )}
    >
      <span className="flex max-w-[80%] flex-col items-center gap-2 text-center text-sm font-medium">
        <ImageIcon className="size-6 opacity-70" />
        {label}
      </span>
    </div>
  )
}
