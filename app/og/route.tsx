import { ImageResponse } from "next/og"
import type { NextRequest } from "next/server"

import { company } from "@/lib/site-config"

/*
 * Share image for links posted to Facebook, LinkedIn, texts and so on:
 * /og?title=Furnace%20Repair. Every page gets one through pageMetadata() in
 * lib/seo.ts. Satori supports flexbox only, and hex colours, not oklch.
 */
const colors = {
  brand: "#CD1918",
  brandLight: "#F0715F",
  ink: "#242321",
  inkForeground: "#FAF9F7",
  inkMuted: "#C2C0BC",
}

export function GET(request: NextRequest) {
  const title = (request.nextUrl.searchParams.get("title") ?? company.name).slice(0, 90)

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: colors.ink,
          backgroundImage: `radial-gradient(circle at 100% 0%, rgba(205, 25, 24, 0.35), transparent 55%)`,
          borderTop: `14px solid ${colors.brand}`,
          padding: "64px 72px",
          color: colors.inkForeground,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 76,
              height: 76,
              borderRadius: 16,
              backgroundColor: colors.brand,
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            {company.shortName}
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: colors.brandLight,
            }}
          >
            {company.name}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: title.length > 50 ? 64 : 76, fontWeight: 800, lineHeight: 1.08 }}>
          {title}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(255, 255, 255, 0.12)",
            paddingTop: 28,
            fontSize: 28,
            color: colors.inkMuted,
          }}
        >
          <div style={{ display: "flex" }}>Plumbing · Heating · Cooling · Mankato, MN</div>
          <div style={{ display: "flex", fontWeight: 700, color: colors.inkForeground }}>{company.phone}</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" },
    },
  )
}
