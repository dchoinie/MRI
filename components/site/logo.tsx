import Image from "next/image"

import logoOnDark from "@/public/brand/mri-logo-on-dark.png"
import logo from "@/public/brand/mri-logo.png"
import { cn } from "@/lib/utils"

/**
 * MRI logo. Transparent PNGs made from public/mri_logo.jpg (white removed, cropped).
 * "light" is for white/light backgrounds; "dark" swaps the black parts to white for ink backgrounds.
 * Replace with an SVG if MRI ever supplies a vector original (asset request C1).
 */
export function Logo({
  tone = "light",
  className,
  preload = false,
}: {
  tone?: "light" | "dark"
  className?: string
  /** Set on the header logo so it loads first. */
  preload?: boolean
}) {
  return (
    <Image
      src={tone === "light" ? logo : logoOnDark}
      alt="Mechanical Resources, Inc. (MRI)"
      preload={preload}
      className={cn("h-12 w-auto", className)}
    />
  )
}
