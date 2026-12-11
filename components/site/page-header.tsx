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
 * `variant="commercial"` swaps the residential red glow for a blueprint grid,
 * shows the eyebrow as a drawing-label tag, and adds an optional `stats`
 * spec strip along the bottom, so commercial pages read as their own section.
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
  variant = "residential",
  stats,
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
  variant?: "residential" | "commercial";
  /** Commercial only: key figures shown as a spec strip along the bottom. */
  stats?: { value: React.ReactNode; label: string }[];
}) {
  const commercial = variant === "commercial";

  return (
    <section className="relative">
      <div className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        {commercial ? (
          <>
            <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-brand" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(1_0_0/5%)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/5%)_1px,transparent_1px)] bg-size-[48px_48px] mask-[linear-gradient(to_bottom,black_40%,transparent)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(1_0_0/2.5%)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/2.5%)_1px,transparent_1px)] bg-size-[12px_12px] mask-[linear-gradient(to_bottom,black_30%,transparent)]"
            />
          </>
        ) : (
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 -left-40 -z-10 size-[560px] rounded-full bg-brand/25 blur-3xl"
          />
        )}
        <div
          className={cn(
            "mx-auto grid max-w-7xl items-center gap-10 px-4 pt-8 sm:px-6 lg:gap-16 lg:px-8 lg:pt-10",
            (image || aside) && "lg:grid-cols-[1.15fr_1fr]",
            overlap
              ? "pb-32 lg:pb-36"
              : commercial && stats
                ? "pb-12 lg:pb-16"
                : "pb-14 lg:pb-20",
          )}
        >
          <Reveal className={cn(!image && !aside && "max-w-3xl")}>
            <Breadcrumbs tone="dark" crumbs={crumbs} current={current} />

            {eyebrow &&
              (commercial ? (
                <p className="mt-8 inline-flex items-center border border-ink-border font-mono text-xs font-medium tracking-widest uppercase">
                  <span className="flex items-center gap-2 bg-brand px-3 py-1.5 text-brand-foreground">
                    {Icon && <Icon className="size-3.5" />}
                    Commercial
                  </span>
                  <span className="px-3 py-1.5 text-ink-muted">{eyebrow}</span>
                </p>
              ) : (
                <p className="mt-8 inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-brand-light uppercase">
                  {Icon && <Icon className="size-4" />}
                  {eyebrow}
                </p>
              ))}
            <h1
              className={cn(
                "text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl lg:text-6xl",
                eyebrow ? (commercial ? "mt-5" : "mt-3") : "mt-8",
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

        {commercial && stats && stats.length > 0 && (
          <div className="border-t border-ink-border">
            <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={cn(
                    "flex flex-col-reverse gap-1 py-6 pr-4",
                    i % 2 === 1 && "border-l border-ink-border pl-4 sm:pl-6",
                    i >= 2 && "border-t border-ink-border lg:border-t-0",
                    i === 2 && "lg:border-l lg:pl-6",
                  )}
                >
                  <dt className="font-mono text-xs tracking-widest text-ink-muted uppercase">
                    {stat.label}
                  </dt>
                  <dd className="font-heading text-2xl font-extrabold sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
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
