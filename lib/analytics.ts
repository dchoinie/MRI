import { sendGAEvent } from "@next/third-parties/google"

/**
 * Google Analytics (GA4). Everything here does nothing until NEXT_PUBLIC_GA_ID
 * is set, so development and staging send nothing and log nothing.
 * Set the ID (G-XXXXXXX) on the live site's hosting; see .env.example.
 */
export const gaId = process.env.NEXT_PUBLIC_GA_ID

/**
 * Events the site sends. Mark phone_click, generate_lead and bid_request as
 * "key events" in GA (Admin → Events) so they count as conversions.
 */
type Events = {
  /** Any tap-to-call link. */
  phone_click: { link_text: string; page_path: string; emergency: boolean }
  /** "Directions" / map links. */
  directions_click: { link_text: string; page_path: string }
  /** Estimate request sent (contact page). */
  generate_lead: { form: "estimate"; customer_type: string }
  /** Commercial bid request sent. */
  bid_request: { form: "bid" }
}

export function trackEvent<Name extends keyof Events>(name: Name, params: Events[Name]) {
  if (!gaId) return
  sendGAEvent("event", name, params)
}
