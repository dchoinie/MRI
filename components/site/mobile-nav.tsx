"use client"

import { useState } from "react"
import Link from "next/link"
import { Clock, MapPin, Menu, Phone } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "@/components/site/logo"
import { company, estimateHref, isNavGroup, mainNav } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className={cn(buttonVariants({ variant: "ghost", size: "icon-lg" }), "lg:hidden")}
        aria-label="Open menu"
      >
        <Menu className="size-6" />
      </SheetTrigger>

      <SheetContent side="right" className="w-full gap-0 overflow-y-auto p-0 sm:max-w-sm">
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
          <Link href="/" onClick={close} className="w-fit">
            <Logo className="h-11" />
          </Link>
        </SheetHeader>

        <nav className="px-5 py-2" aria-label="Main">
          <Accordion>
            {mainNav.map((item) =>
              isNavGroup(item) ? (
                <AccordionItem key={item.title} value={item.title} className="border-b">
                  <AccordionTrigger className="py-4 text-base font-semibold hover:no-underline">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="pb-3 [&_a]:no-underline">
                    <ul className="flex flex-col">
                      <li>
                        <Link
                          href={item.href}
                          onClick={close}
                          className="block rounded-md px-3 py-2.5 font-semibold text-brand hover:bg-accent"
                        >
                          {item.title} overview
                        </Link>
                      </li>
                      {item.items.map((link) => (
                        <li key={link.href + link.title}>
                          <Link
                            href={link.href}
                            onClick={close}
                            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-foreground hover:bg-accent"
                          >
                            {link.icon && <link.icon className="size-4 text-brand" />}
                            {link.title}
                          </Link>
                        </li>
                      ))}
                      {item.cta && (
                        <li>
                          <Link
                            href={item.cta.href}
                            onClick={close}
                            className="flex items-center gap-3 rounded-md px-3 py-2.5 font-semibold text-brand hover:bg-accent"
                          >
                            {item.cta.icon && <item.cta.icon className="size-4" />}
                            {item.cta.title} →
                          </Link>
                        </li>
                      )}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={close}
                  className="block border-b py-4 text-base font-semibold"
                >
                  {item.title}
                </Link>
              )
            )}
          </Accordion>
        </nav>

        <div className="mt-auto flex flex-col gap-3 bg-muted px-5 py-6">
          <Link
            href={estimateHref}
            onClick={close}
            className={cn(buttonVariants({ size: "lg" }), "h-12 text-base font-semibold")}
          >
            Request an Estimate
          </Link>
          <a
            href={company.phoneHref}
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 text-base font-semibold")}
          >
            <Phone /> {company.phone}
          </a>
          <div className="mt-2 space-y-1.5 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <Clock className="size-4" /> {company.hours}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4" /> {company.address.street}, {company.address.city}, {company.address.state}
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
