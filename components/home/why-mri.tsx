import Image from "next/image"
import { Award, BadgeCheck, DraftingCompass, Handshake, HardHat, Settings } from "lucide-react"

import workersImage from "@/public/workers4.jpg"
import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"

/** Every point here comes from MRI's current site copy; nothing new is claimed. */
const reasons = [
  {
    icon: Handshake,
    title: "You're the priority",
    body: "We build long-term relationships with homeowners, businesses and contractors through professional work and real communication.",
  },
  {
    icon: Settings,
    title: "Full-service HVAC",
    body: "We design the right system, install it properly and keep it running efficiently, and we'll even fill out your rebate paperwork.",
  },
  {
    icon: DraftingCompass,
    title: "Design-build specialists",
    body: "Complete solutions from the first plan to the final inspection, fitted to your needs and your budget.",
  },
  {
    icon: HardHat,
    title: "Award-winning safety",
    body: "Recognized with Associated Builders & Contractors' Step and Platinum Step safety awards.",
  },
  {
    icon: BadgeCheck,
    title: "Licensed, bonded & insured",
    body: "Licensed plumbers and a team that completes continuing education every year through trade organizations.",
  },
  {
    icon: Award,
    title: "Brands you can trust",
    body: "An authorized Lennox dealer, installing Kohler, Moen, Delta, A.O. Smith, State and Uponor products.",
  },
]

export function WhyMri() {
  return (
    <section className="bg-muted/60">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-8 lg:py-28">
        <Reveal className="flex flex-col">
          <SectionHeading
            eyebrow="Why MRI"
            title="Quality product. Quality project."
            description="Mechanical Resources knows every side of mechanical contracting, and we manage every job, big or small, in a timely, professional manner."
          />
          <div className="relative mt-10 aspect-4/3 w-full overflow-hidden rounded-xl shadow-lg lg:mt-auto">
            <Image
              src={workersImage}
              alt="Technician explaining a smart thermostat to a homeowner"
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 38vw, 100vw"
              className="object-cover object-[45%_30%]"
            />
          </div>
        </Reveal>

        <div className="grid content-start gap-5 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={0.05 * i}>
              <div className="h-full rounded-xl border bg-background p-6 transition-shadow hover:shadow-md">
                <span className="flex size-11 items-center justify-center rounded-lg bg-brand text-brand-foreground">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
