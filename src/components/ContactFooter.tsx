"use client";

import { useState } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const EMAIL = "kalkan.villakucuk@gmail.com";
const PHONE_DISPLAY = "+44 7951 861 982";
const PHONE_TEL = "+447951861982";

type FieldProps = {
  label: string;
  name: string;
  type: string;
  autoComplete?: string;
  required?: boolean;
  min?: number;
  max?: number;
  className?: string;
};

function Field({
  label,
  name,
  type,
  autoComplete,
  required,
  min,
  max,
  className = "",
}: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="text-[0.65rem] uppercase tracking-[0.35em] text-linen/55"
      >
        {label}
        {required ? (
          <span aria-hidden className="ml-1 text-terracotta">
            *
          </span>
        ) : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        min={min}
        max={max}
        className="mt-2 block w-full border-0 border-b border-linen/30 bg-transparent py-3 text-base text-linen placeholder:text-linen/40 focus:border-terracotta focus:outline-none focus:ring-0"
      />
    </div>
  );
}

type Status = "idle" | "submitting" | "sent" | "error";

export function ContactFooter() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting" || status === "sent") return;

    setStatus("submitting");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    // No backend wired yet. Log the payload so the structure is visible during
    // local review; replace this block with a real submission (Formspree,
    // Resend, custom API route, etc.) before launch.
    if (typeof window !== "undefined") {
      console.info("[Villa Küçük] Enquiry submitted", payload);
    }

    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus("sent");
  }

  return (
    <footer className="bg-charcoal text-linen">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 sm:px-12 sm:py-32 lg:grid-cols-2 lg:gap-24">
        {/* Invitation + direct channels */}
        <div className="space-y-12">
          <RevealGroup stagger={0.14} className="space-y-6">
            <RevealItem>
              <p className="text-[0.7rem] uppercase tracking-[0.45em] text-linen/60">
                Enquiries
              </p>
            </RevealItem>
            <RevealItem>
              <h2 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                Plan your season at Villa Küçük.
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="max-w-md text-base font-light leading-relaxed text-linen/75 sm:text-lg">
                We respond personally to every enquiry, usually within a day.
                Tell us your dates, your party, and what you&rsquo;re hoping
                for, and we&rsquo;ll take it from there.
              </p>
            </RevealItem>
          </RevealGroup>

          <Reveal delay={0.2}>
            <dl className="space-y-8 border-t border-linen/15 pt-10">
              <div>
                <dt className="text-[0.65rem] uppercase tracking-[0.35em] text-linen/55">
                  Email
                </dt>
                <dd className="mt-2 font-serif text-xl sm:text-2xl">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-block border-b border-linen/30 pb-1 transition-colors hover:border-terracotta hover:text-terracotta"
                  >
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[0.65rem] uppercase tracking-[0.35em] text-linen/55">
                  Telephone
                </dt>
                <dd className="mt-2 font-serif text-xl sm:text-2xl">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="inline-block border-b border-linen/30 pb-1 transition-colors hover:border-terracotta hover:text-terracotta"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Enquiry form */}
        <Reveal delay={0.1}>
          {status === "sent" ? (
            <div
              role="status"
              aria-live="polite"
              className="flex h-full flex-col justify-center gap-6 border border-linen/15 p-10 sm:p-14"
            >
              <p className="text-[0.7rem] uppercase tracking-[0.45em] text-terracotta">
                Enquiry received
              </p>
              <p className="font-serif text-3xl leading-tight sm:text-4xl">
                Thank you. We&rsquo;ll be in touch shortly.
              </p>
              <p className="text-base font-light leading-relaxed text-linen/75 sm:text-lg">
                A note has been sent. If your trip is imminent, do feel free to
                call us on{" "}
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="text-linen underline decoration-linen/30 underline-offset-4 hover:text-terracotta hover:decoration-terracotta"
                >
                  {PHONE_DISPLAY}
                </a>
                .
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-8"
              aria-label="Enquiry form"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  label="Name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
                <Field label="Arrival" name="arrival" type="date" />
                <Field label="Departure" name="departure" type="date" />
                <Field
                  label="Party size"
                  name="party"
                  type="number"
                  min={1}
                  max={6}
                  className="sm:col-span-2"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-[0.65rem] uppercase tracking-[0.35em] text-linen/55"
                >
                  Your message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your trip…"
                  className="mt-2 block w-full resize-none border-0 border-b border-linen/30 bg-transparent py-3 text-base text-linen placeholder:text-linen/40 focus:border-terracotta focus:outline-none focus:ring-0"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-2 inline-flex items-center gap-3 border border-linen/40 px-8 py-4 text-[0.7rem] uppercase tracking-[0.35em] text-linen transition-colors hover:border-terracotta hover:text-terracotta disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? "Sending…" : "Send enquiry"}
                <span aria-hidden>{status === "submitting" ? "" : "→"}</span>
              </button>
            </form>
          )}
        </Reveal>
      </div>

      <div className="border-t border-linen/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row sm:px-12">
          <p className="font-serif text-base">Villa Küçük</p>
          <p className="text-xs uppercase tracking-[0.3em] text-linen/55">
            Ortaalan · Kalkan · Turkey
          </p>
        </div>
      </div>
    </footer>
  );
}
