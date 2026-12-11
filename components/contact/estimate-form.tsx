"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, CircleAlert, House, LoaderCircle, Phone, Send } from "lucide-react";

import { submitEstimate, type EstimateState } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { Tbd } from "@/components/site/section-heading";
import { trackEvent } from "@/lib/analytics";
import { company } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const services = {
  residential: [
    "Heating repair or replacement",
    "Cooling repair or replacement",
    "Plumbing",
    "Water heater",
    "In-floor heating",
    "Indoor air quality",
    "New home or remodel",
    "Maintenance plan",
    "Something else",
  ],
  commercial: [
    "Commercial plumbing",
    "Commercial HVAC",
    "Design-build project",
    "Service agreement",
    "Something else",
  ],
} as const;

type RequestType = keyof typeof services;

const initialState: EstimateState = { status: "idle", message: "" };

export function EstimateForm() {
  const [state, formAction, pending] = useActionState(submitEstimate, initialState);
  const [type, setType] = useState<RequestType>(
    state.values?.type === "commercial" ? "commercial" : "residential",
  );
  const v = state.values ?? {};

  // Analytics: count a successful request (fires once per successful submit).
  useEffect(() => {
    if (state.status === "success") {
      trackEvent("generate_lead", { form: "estimate", customer_type: state.values?.type ?? "unknown" });
    }
  }, [state]);

  // Remount fields after each submit so defaultValue refills them (React resets forms after an action).
  const formKey = JSON.stringify(v);

  return (
    <form action={formAction} key={formKey} noValidate className="space-y-6">
      <p className="text-sm">
        <Tbd note="Who receives requests (feature question 1); see app/contact/actions.ts">
          Form not connected yet
        </Tbd>
      </p>

      <fieldset>
        <legend className="text-sm font-semibold">This is for my&hellip;</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 rounded-xl bg-muted p-1.5">
          {(
            [
              { value: "residential", label: "Home", icon: House },
              { value: "commercial", label: "Business", icon: Building2 },
            ] as const
          ).map(({ value, label, icon: Icon }) => (
            <label
              key={value}
              className={cn(
                "flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                type === value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <input
                type="radio"
                name="type"
                value={value}
                checked={type === value}
                onChange={() => setType(value)}
                className="sr-only"
              />
              <Icon className={cn("size-4", type === value && "text-brand")} /> {label}
            </label>
          ))}
        </div>
      </fieldset>

      {type === "commercial" && (
        <p className="flex items-start gap-3 rounded-xl border border-brand/20 bg-brand-subtle p-4 text-sm">
          <Building2 className="mt-0.5 size-4 shrink-0 text-brand" />
          <span>
            Have plans and specs to bid?{" "}
            <Link href="/commercial/request-a-bid" className="font-semibold text-brand hover:underline">
              Use our bid request form
            </Link>{" "}
            to send drawings.
          </span>
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={state.errors?.name} className="sm:col-span-2">
          <Input id="name" name="name" autoComplete="name" defaultValue={v.name} className="h-11" aria-invalid={!!state.errors?.name} />
        </Field>
        <Field id="phone" label="Phone">
          <Input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className="h-11" aria-invalid={!!state.errors?.contact} />
        </Field>
        <Field id="email" label="Email">
          <Input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className="h-11" aria-invalid={!!state.errors?.contact} />
        </Field>
        {state.errors?.contact && (
          <p className="-mt-3 text-sm text-destructive sm:col-span-2">{state.errors.contact}</p>
        )}
        <Field id="service" label="What do you need?">
          <NativeSelect id="service" name="service" defaultValue={v.service} className="h-11 w-full">
            {services[type].map((service) => (
              <NativeSelectOption key={service} value={service}>
                {service}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field id="address" label={type === "commercial" ? "Company or project location" : "Address or town"} optional>
          <Input id="address" name="address" autoComplete={type === "residential" ? "street-address" : "organization"} defaultValue={v.address} className="h-11" />
        </Field>
        <Field id="message" label="Tell us about it" error={state.errors?.message} className="sm:col-span-2">
          <Textarea
            id="message"
            name="message"
            rows={5}
            defaultValue={v.message}
            placeholder={
              type === "commercial"
                ? "Building type, scope of work, timeline…"
                : "What's going on, how old the system is, when works for a visit…"
            }
            aria-invalid={!!state.errors?.message}
          />
        </Field>
      </div>

      {state.status === "error" && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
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

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={pending} className="h-12 px-7 text-base font-semibold">
          {pending ? <LoaderCircle className="animate-spin" /> : <Send />}
          {type === "commercial" ? "Send Request" : "Request an Estimate"}
        </Button>
        <p className="text-sm text-muted-foreground">
          We&apos;ll get back to you during business hours. For emergencies,{" "}
          <a href={company.emergencyPhoneHref} className="font-semibold text-brand hover:underline">
            call {company.emergencyPhone}
            <ArrowRight className="ml-0.5 inline size-3.5" />
          </a>
        </p>
      </div>
    </form>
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
