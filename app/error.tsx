"use client";

import { useEffect } from "react";
import Link from "next/link";
import { House, Phone, RotateCw, TriangleAlert } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { company } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * Shown when a page fails to render. Renders inside the root layout, so the
 * header (and its phone number) still works. Errors in the layout itself fall
 * through to app/global-error.tsx. In this Next version the props are
 * `error: unknown` and `retry`, not `reset`.
 */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // TODO: send to an error-reporting service if we add one.
    console.error(error);
  }, [error]);

  const digest = error instanceof Error && "digest" in error ? String(error.digest) : null;

  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:py-28">
      <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-brand-subtle text-brand">
        <TriangleAlert className="size-7" />
      </span>
      <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl">Something went wrong on our end.</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
        Sorry about that. Try loading the page again. If you need us now, calling is the fastest
        way to reach us, any time of day for emergencies.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button size="lg" className="h-13 px-7 text-base font-semibold" onClick={() => retry()}>
          <RotateCw /> Try Again
        </Button>
        <a
          href={company.phoneHref}
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-13 px-7 text-base font-semibold")}
        >
          <Phone className="text-brand" /> {company.phone}
        </a>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "h-13 px-7 text-base font-semibold")}
        >
          <House /> Home
        </Link>
      </div>

      {digest && <p className="mt-10 font-mono text-xs text-muted-foreground">Reference: {digest}</p>}
    </section>
  );
}
