"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Building2, Star } from "lucide-react";

import { projectSectors, sectorIcons, totalClients } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** Reads `?sector=` from the URL. Wrap in <Suspense> with <DirectoryView active={null} /> as the fallback. */
export function ProjectDirectory() {
  const sector = useSearchParams().get("sector");
  const active = projectSectors.some((s) => s.slug === sector) ? sector : null;
  return <DirectoryView active={active} />;
}

/**
 * Sector filter chips plus the client list. Chips are plain links, so the filter
 * works without JavaScript and each sector has a shareable URL.
 */
export function DirectoryView({ active }: { active: string | null }) {
  const sectors = active
    ? projectSectors.filter((s) => s.slug === active)
    : projectSectors;
  const shown = sectors.reduce((n, s) => n + s.clients.length, 0);

  return (
    <div>
      <nav aria-label="Filter by sector" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <ul className="flex gap-2 pb-2 sm:flex-wrap">
          <li>
            <FilterChip href="/commercial/projects" selected={!active}>
              All <span className="opacity-60">{totalClients}</span>
            </FilterChip>
          </li>
          {projectSectors.map((s) => {
            const Icon = sectorIcons[s.slug] ?? Building2;
            return (
              <li key={s.slug}>
                <FilterChip
                  href={`/commercial/projects?sector=${s.slug}`}
                  selected={active === s.slug}
                >
                  <Icon className="size-4" /> {s.name}{" "}
                  <span className="opacity-60">{s.clients.length}</span>
                </FilterChip>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="mt-6 font-mono text-xs tracking-widest text-muted-foreground uppercase" aria-live="polite">
        Showing {shown} {shown === 1 ? "client" : "clients"}
        {active && ` · ${sectors[0].name}`}
      </p>

      <div className="mt-8 space-y-14">
        {sectors.map((s) => {
          const Icon = sectorIcons[s.slug] ?? Building2;
          return (
            <section key={s.slug} aria-labelledby={`sector-${s.slug}`}>
              <div className="flex items-center gap-3 border-b-2 border-foreground pb-3">
                <Icon className="size-5 text-brand" />
                <h2 id={`sector-${s.slug}`} className="text-2xl font-bold">
                  {s.name}
                </h2>
                <span className="ml-auto font-mono text-sm text-muted-foreground">
                  {String(s.clients.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
                {s.clients.map((client) => (
                  <li
                    key={client.name}
                    className="flex items-center gap-3 border-b py-4 sm:pr-6"
                  >
                    <span
                      className={cn(
                        "size-2 shrink-0",
                        client.featured ? "bg-brand" : "bg-border",
                      )}
                    />
                    <span className={cn(client.featured && "font-semibold")}>
                      {client.name}
                    </span>
                    {client.featured && (
                      <Star className="size-3.5 fill-brand text-brand" aria-label="Featured client" />
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function FilterChip({
  href,
  selected,
  children,
}: {
  href: string;
  selected: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={selected ? "page" : undefined}
      className={cn(
        "flex items-center gap-2 border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
        selected
          ? "border-ink bg-ink text-ink-foreground"
          : "bg-background hover:border-brand/40 hover:text-brand",
      )}
    >
      {children}
    </Link>
  );
}
