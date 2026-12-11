/**
 * Structured data for search engines, as a JSON-LD script tag.
 * `<` is escaped so the payload can't close the script tag early.
 */
export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
