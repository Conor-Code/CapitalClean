"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/site";

const inputClass =
  "mt-2 block w-full rounded-sm border border-steel bg-charcoal px-4 py-3 text-bone placeholder-ash/60 focus:border-safety focus:outline-none focus:ring-1 focus:ring-safety";
const labelClass =
  "block text-sm font-semibold uppercase tracking-wide text-bone";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  // Placeholder only — no backend submission wired up yet.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-md border border-safety/60 bg-charcoal p-8 text-center"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-safety text-2xl font-black text-charcoal">
          ✓
        </div>
        <h3 className="mt-4 text-xl font-bold uppercase tracking-tight text-bone">
          Thanks — that&apos;s a demo submission
        </h3>
        <p className="mt-2 text-sm text-ash">
          This form is a placeholder and isn&apos;t connected to a mailbox yet.
          In the meantime, call or email us directly and we&apos;ll get straight
          back to you.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-bold uppercase tracking-wide text-safety hover:text-safety-dark"
        >
          ← Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Jane Smith"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Acme Logistics Ltd"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="jane@acme.co.uk"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="07700 900123"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className={labelClass}>
          Service of interest
        </label>
        <select id="service" name="service" defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select a service…
          </option>
          {SERVICES.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.title}
            </option>
          ))}
          <option value="multiple">Multiple / full contract</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Tell us about your site
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Size of the unit, what you need cleaning, and how often…"
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-sm bg-safety px-6 py-3 text-sm font-bold uppercase tracking-wide text-charcoal transition-colors hover:bg-safety-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-light focus-visible:ring-safety sm:w-auto"
      >
        Request a quote
      </button>
      <p className="text-xs text-ash">
        This is a demo form and does not yet send messages. Your details
        won&apos;t be stored.
      </p>
    </form>
  );
}
