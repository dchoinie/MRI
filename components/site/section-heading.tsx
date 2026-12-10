import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: "left" | "center"
  tone?: "light" | "dark"
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "text-sm font-semibold tracking-wider uppercase",
            tone === "light" ? "text-brand" : "text-brand-light"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed",
            tone === "light" ? "text-muted-foreground" : "text-ink-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}

/** Marks a value we're still waiting on MRI for, so it stands out in review. */
export function Tbd({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <span
      title={note ?? "Waiting on MRI"}
      className="rounded-sm bg-amber-300/30 px-1 underline decoration-amber-500 decoration-dashed underline-offset-4"
    >
      {children}
    </span>
  )
}
