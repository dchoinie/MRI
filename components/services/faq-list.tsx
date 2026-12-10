import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

export type Faq = { question: string; answer: string }

/**
 * FAQ list plus matching FAQPage structured data for search results.
 * Only the list itself: each page decides the section layout around it.
 * `layout="grid"` shows every answer open in two columns instead of an accordion.
 */
export function FaqList({
  faqs,
  layout = "accordion",
  className,
}: {
  faqs: Faq[]
  layout?: "accordion" | "grid"
  className?: string
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      {layout === "grid" ? (
        <dl className={cn("grid gap-x-12 gap-y-10 md:grid-cols-2", className)}>
          {faqs.map((faq) => (
            <div key={faq.question}>
              <dt className="text-lg font-bold">{faq.question}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      ) : (
      <Accordion className={cn("border-y", className)}>
        {faqs.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline sm:text-lg">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
              <p>{faq.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      )}
    </>
  )
}
