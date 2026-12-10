"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { isNavGroup, mainNav, type NavGroup } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const triggerClass = cn(
  navigationMenuTriggerStyle(),
  "h-10 bg-transparent px-3 text-[0.95rem] font-semibold text-foreground hover:bg-accent hover:text-brand focus:bg-accent data-popup-open:text-brand"
)

export function DesktopNav() {
  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList className="gap-1">
        {mainNav.map((item) =>
          isNavGroup(item) ? (
            <NavigationMenuItem key={item.title}>
              <NavigationMenuTrigger className={triggerClass}>
                {item.title}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <DropdownPanel group={item} />
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={item.title}>
              <NavigationMenuLink
                className={triggerClass}
                render={<Link href={item.href} />}
              >
                {item.title}
              </NavigationMenuLink>
            </NavigationMenuItem>
          )
        )}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function DropdownPanel({ group }: { group: NavGroup }) {
  const wide = group.items.length > 4

  return (
    <div className={cn("grid gap-1 p-1", wide ? "w-[680px] grid-cols-[220px_1fr]" : "w-[520px] grid-cols-[200px_1fr]")}>
      {/* Feature panel */}
      <div className="flex flex-col justify-between rounded-md bg-ink p-5 text-ink-foreground">
        <div>
          <p className="font-heading text-lg font-bold">{group.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{group.blurb}</p>
        </div>
        <div className="mt-6 flex flex-col gap-2">
          <NavigationMenuLink
            render={<Link href={group.href} />}
            className="group/overview p-0 text-sm font-semibold text-ink-foreground hover:bg-transparent hover:text-brand-light focus:bg-transparent"
          >
            {group.title} overview
            <ArrowRight className="transition-transform group-hover/overview:translate-x-0.5" />
          </NavigationMenuLink>
          {group.cta && (
            <NavigationMenuLink
              render={<Link href={group.cta.href} />}
              className="justify-center bg-brand px-3 py-2 text-sm font-semibold text-brand-foreground hover:bg-brand-hover focus:bg-brand-hover"
            >
              {group.cta.icon && <group.cta.icon />}
              {group.cta.title}
            </NavigationMenuLink>
          )}
        </div>
      </div>

      {/* Links */}
      <ul className={cn("grid content-start gap-0.5", wide && "grid-cols-2")}>
        {group.items.map((link) => (
          <li key={link.href + link.title}>
            <NavigationMenuLink
              render={<Link href={link.href} />}
              className="group/link items-start gap-3 p-3 hover:bg-accent focus:bg-accent"
            >
              {link.icon && (
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-brand-subtle text-brand transition-colors group-hover/link:bg-brand group-hover/link:text-brand-foreground">
                  <link.icon className="size-[18px]" />
                </span>
              )}
              <span className="flex flex-col">
                <span className="font-semibold text-foreground">{link.title}</span>
                {link.description && (
                  <span className="text-[0.8rem] leading-snug text-muted-foreground">
                    {link.description}
                  </span>
                )}
              </span>
            </NavigationMenuLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
