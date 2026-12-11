"use client";

import { useActionState, useEffect, useState } from "react";
import { CircleAlert, FileUp, LoaderCircle, Paperclip, Phone, Send, X } from "lucide-react";

import { submitBid, type BidState } from "@/app/commercial/request-a-bid/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tbd } from "@/components/site/section-heading";
import { trackEvent } from "@/lib/analytics";
import { company } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const trades = ["Plumbing", "HVAC", "In-floor heat", "Design-build"];

const initialState: BidState = { status: "idle", message: "" };

export function BidForm() {
  const [state, formAction, pending] = useActionState(submitBid, initialState);
  const [files, setFiles] = useState<File[]>([]);
  const v = state.values ?? {};
  const chosenTrades = v.trades ? v.trades.split(",") : [];
  const formKey = JSON.stringify(v);

  // Analytics: count a successful bid request (fires once per successful submit).
  useEffect(() => {
    if (state.status === "success") trackEvent("bid_request", { form: "bid" });
  }, [state]);

  return (
    <form action={formAction} key={formKey} noValidate className="space-y-10 font-sans">
      <p className="text-sm">
        <Tbd note="Who receives bids and how plans are uploaded (feature question 2); see actions.ts">
          Form not connected yet
        </Tbd>
      </p>

      <Group number="01" title="Your company">
        <Field id="company" label="Company" error={state.errors?.company} className="sm:col-span-2">
          <Input id="company" name="company" autoComplete="organization" defaultValue={v.company} className="h-11" aria-invalid={!!state.errors?.company} />
        </Field>
        <Field id="name" label="Contact name" error={state.errors?.name}>
          <Input id="name" name="name" autoComplete="name" defaultValue={v.name} className="h-11" aria-invalid={!!state.errors?.name} />
        </Field>
        <Field id="phone" label="Phone">
          <Input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className="h-11" aria-invalid={!!state.errors?.contact} />
        </Field>
        <Field id="email" label="Email" error={state.errors?.contact} className="sm:col-span-2">
          <Input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className="h-11" aria-invalid={!!state.errors?.contact} />
        </Field>
      </Group>

      <Group number="02" title="The project">
        <Field id="project" label="Project name" error={state.errors?.project} className="sm:col-span-2">
          <Input id="project" name="project" defaultValue={v.project} className="h-11" aria-invalid={!!state.errors?.project} />
        </Field>
        <Field id="location" label="Location" optional>
          <Input id="location" name="location" placeholder="City or address" defaultValue={v.location} className="h-11" />
        </Field>
        <Field id="bidDate" label="Bid due date" optional>
          <Input id="bidDate" name="bidDate" type="date" defaultValue={v.bidDate} className="h-11" />
        </Field>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-semibold">Trades to bid</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {trades.map((trade) => (
              <label
                key={trade}
                className="flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-sm font-semibold transition-colors has-checked:border-ink has-checked:bg-ink has-checked:text-ink-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
              >
                <input
                  type="checkbox"
                  name="trades"
                  value={trade}
                  defaultChecked={chosenTrades.includes(trade)}
                  className="sr-only"
                />
                {trade}
              </label>
            ))}
          </div>
          {state.errors?.trades && <p className="mt-2 text-sm text-destructive">{state.errors.trades}</p>}
        </fieldset>
      </Group>

      <Group number="03" title="Plans & specs">
        <div className="sm:col-span-2">
          <label
            htmlFor="plans"
            className="flex cursor-pointer flex-col items-center gap-2 border-2 border-dashed p-8 text-center transition-colors hover:border-brand/50 hover:bg-brand-subtle has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
          >
            <FileUp className="size-8 text-brand" />
            <span className="font-semibold">Choose drawings and specs</span>
            <span className="text-sm text-muted-foreground">
              PDF, DWG or ZIP. Max size{" "}
              <Tbd note="Largest file MRI can accept (feature question 2)">TBD</Tbd>
            </span>
            {/* No `name` yet: files aren't sent until direct-to-storage upload is set up (see actions.ts). */}
            <input
              id="plans"
              type="file"
              multiple
              accept=".pdf,.dwg,.zip,application/pdf,application/zip"
              className="sr-only"
              onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
            />
          </label>
          {files.length > 0 && (
            <ul className="mt-3 divide-y border">
              {files.map((file, i) => (
                <li key={`${file.name}-${i}`} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                  <Paperclip className="size-4 shrink-0 text-muted-foreground" />
                  <span className="flex-1 truncate">{file.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(1)} MB
                  </span>
                  <button
                    type="button"
                    onClick={() => setFiles((f) => f.filter((_, j) => j !== i))}
                    className="text-muted-foreground hover:text-destructive"
                    aria-label={`Remove ${file.name}`}
                  >
                    <X className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Field id="planLink" label="Or link to a plan room" optional className="sm:col-span-2">
          <Input id="planLink" name="planLink" type="url" placeholder="https://" defaultValue={v.planLink} className="h-11" />
        </Field>
        <Field id="notes" label="Notes" optional className="sm:col-span-2">
          <Textarea id="notes" name="notes" rows={4} defaultValue={v.notes} placeholder="Scope, alternates, addenda, site walk dates…" />
        </Field>
      </Group>

      {state.status === "error" && (
        <div role="alert" className="flex items-start gap-3 border border-destructive/30 bg-destructive/5 p-4 text-sm">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
          <span>
            {state.message}{" "}
            {!state.errors && (
              <a href={company.phoneHref} className="font-semibold whitespace-nowrap text-brand hover:underline">
                <Phone className="mr-1 inline size-3.5" />
                {company.phone}
              </a>
            )}
          </span>
        </div>
      )}

      <Button type="submit" size="lg" disabled={pending} className="h-12 px-7 text-base font-semibold">
        {pending ? <LoaderCircle className="animate-spin" /> : <Send />} Send Bid Request
      </Button>
    </form>
  );
}

function Group({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="flex w-full items-center gap-3 border-b-2 border-foreground pb-3">
        <span className="font-mono text-xs text-brand">{number}</span>
        <span className="text-lg font-bold">{title}</span>
      </legend>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Field({
  id,
  label,
  error,
  optional,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id} className="font-semibold">
        {label}
        {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
