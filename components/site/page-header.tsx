import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { cn } from "@/lib/utils";

type Crumb = { title: string; href: string };

/** A header button. The first is usually "primary"; internal hrefs use next/link. */
export type HeaderAction = {
  label: string;
  href: string;
  icon?: LucideIcon;
  variant?: "primary" | "outline";
};

/**
 * The standard header layout for every page except Home: a dark band with
 * breadcrumbs, an eyebrow, the page's h1, a short description, and optional
 * actions, trust points and photo. The layout is shared; the content isn't.
 * Each page picks the buttons, points and photo (or `aside` panel) that fit
 * what it's for.
 *
 * `overlap` renders content (e.g. a triage bar) that straddles the band's
 * bottom edge, so the page can lead into its first section.
 */
export function PageHeader({
  crumbs = [{ title: "Home", href: "/" }],
  current,
  eyebrow,
  icon: Icon,
  title,
  description,
  actions,
  points,
  image,
  imageAlt = "",
  imagePosition = "center",
  aside,
  overlap,
}: {
  /** Ancestors of the current page; Home is included by default. */
  crumbs?: Crumb[];
  /** Short name of this page for the breadcrumb trail. */
  current: string;
  eyebrow?: string;
  icon?: LucideIcon;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: HeaderAction[];
  points?: { icon: LucideIcon; label: string }[];
  image?: StaticImageData;
  imageAlt?: string;
  imagePosition?: string;
  /** Custom right-hand panel, used instead of a photo. */
  aside?: React.ReactNode;
  overlap?: React.ReactNode;
}) {
  return (
    <section className="relative">
      <div className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -left-40 -z-10 size-[560px] rounded-full bg-brand/25 blur-3xl"
        />
        <div
          className={cn(
            "mx-auto grid max-w-7xl items-center gap-10 px-4 pt-8 sm:px-6 lg:gap-16 lg:px-8 lg:pt-10",
            (image || aside) && "lg:grid-cols-[1.15fr_1fr]",
            overlap ? "pb-32 lg:pb-36" : "pb-14 lg:pb-20",
          )}
        >
          <Reveal className={cn(!image && !aside && "max-w-3xl")}>
            <Breadcrumbs tone="dark" crumbs={crumbs} current={current} />

            {eyebrow && (
              <p className="mt-8 inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-brand-light uppercase">
                {Icon && <Icon className="size-4" />}
                {eyebrow}
              </p>
            )}
            <h1
              className={cn(
                "text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl lg:text-6xl",
                eyebrow ? "mt-3" : "mt-8",
              )}
            >
              {title}
            </h1>
            {description && (
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">
                {description}
              </p>
            )}

            {actions && actions.length > 0 && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {actions.map((action) => (
                  <HeaderButton key={action.label} {...action} />
                ))}
              </div>
            )}

            {points && points.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-muted">
                {points.map(({ icon: PointIcon, label }) => (
                  <li key={label} className="flex items-center gap-2">
                    <PointIcon className="size-4 text-brand-light" /> {label}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>

          {image && (
            <Reveal delay={0.15}>
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-ink-border">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  preload
                  placeholder="blur"
                  sizes="(min-width: 1280px) 540px, (min-width: 1024px) 44vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: imagePosition }}
                />
              </div>
            </Reveal>
          )}
          {!image && aside && <Reveal delay={0.15}>{aside}</Reveal>}
        </div>
      </div>

      {overlap && (
        <div className="relative mx-auto -mt-20 max-w-7xl px-4 sm:px-6 lg:-mt-24 lg:px-8">
          <Reveal delay={0.1}>{overlap}</Reveal>
        </div>
      )}
    </section>
  );
}

function HeaderButton({
  label,
  href,
  icon: Icon,
  variant = "primary",
}: HeaderAction) {
  const className = cn(
    variant === "primary"
      ? buttonVariants({ size: "lg" })
      : cn(
          buttonVariants({ variant: "ghost", size: "lg" }),
          "border border-ink-border text-ink-foreground hover:bg-white/10 hover:text-ink-foreground",
        ),
    "h-13 px-7 text-base font-semibold whitespace-nowrap",
  );
  const content = (
    <>
      {Icon && <Icon />} {label}
    </>
  );

  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <a href={href} className={className}>
      {content}
    </a>
  );
}
