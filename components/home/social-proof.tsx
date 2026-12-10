import { Quote, Star } from "lucide-react"

import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"

// Brand logos: swap each tile for the manufacturer's official logo file (see content plan §4).
const brands = [
  { name: "Lennox", note: "Authorized dealer" },
  { name: "Kohler" },
  { name: "Moen" },
  { name: "Delta" },
  { name: "A.O. Smith" },
  { name: "State" },
  { name: "Uponor" },
]

export function Brands() {
  return (
    <section className="border-y bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold tracking-wider text-muted-foreground uppercase">
          Brands we install
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {brands.map((brand) => (
            <li
              key={brand.name}
              className="flex h-20 flex-col items-center justify-center rounded-lg border border-dashed bg-background px-3 text-center"
            >
              <span className="font-heading text-lg font-bold text-foreground/70">{brand.name}</span>
              {brand.note && <span className="text-xs font-semibold text-brand">{brand.note}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const reviews = [
  {
    quote:
      "They answered their phone before business hours and instantly rerouted one of their drivers who was headed to another project, to go to our property to look at the furnace that was not working. I genuinely appreciated the quick response, as the temperature in the home was falling. MRI never lets us down!",
    job: "Emergency furnace call",
  },
  {
    quote:
      "Timely and extremely precise service. Very personable and helpful employees. Feels as if you are their only customer! Replaced a rusted out fitting in my residential boiler in record time. Glad to have such an excellent business in my area.",
    job: "Boiler repair",
  },
  {
    quote:
      "Pat at MRI provided us with a very comprehensive assessment of our house needs and what current products on the market would best suit those needs. … It was a big job but they got it done in one day. Both installers were courteous and made sure our cats didn’t get out plus the area they worked in was all cleaned up when they left.",
    job: "Lennox furnace & A/C replacement",
  },
  {
    quote:
      "Working with MRI for our managed properties has been a wonderful experience. They are responsive, thorough and competent. If you are in need of a HVAC/plumbing provider, do not hesitate to contact them.",
    job: "Property management",
  },
]

export function Reviews() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Customer reviews"
          title="What our customers say."
          align="center"
        />
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {reviews.map((review, i) => (
          <Reveal key={review.job} delay={0.06 * i}>
            <figure className="flex h-full flex-col rounded-2xl border bg-card p-8 shadow-sm">
              <div className="flex items-center justify-between">
                <Quote className="size-8 text-brand/40" />
                <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-foreground/90">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-brand">{review.job}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
