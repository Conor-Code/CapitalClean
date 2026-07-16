"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/site";

const inputClass =
  "mt-2 block w-full rounded-sm border border-steel bg-navy px-4 py-3 text-black placeholder-black/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";
const labelClass =
  "block text-sm font-semibold uppercase tracking-wide text-white";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY as string);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-md border border-accent/60 bg-navy p-8 text-center"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-2xl font-black text-white">
          ✓
        </div>
        <h3 className="mt-4 text-xl font-bold uppercase tracking-tight text-white">
          Thanks — we&apos;ll be in touch
        </h3>
        <p className="mt-2 text-sm text-white">
          Your enquiry has been sent. We usually reply within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-bold uppercase tracking-wide text-accent hover:text-accent-dark"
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
            placeholder="CapitalClean"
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

      {/* Honeypot field for spam bots — keep hidden from real users */}
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-sm bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-navy hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-light focus-visible:ring-accent disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Request a quote"}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-400">
          Something went wrong sending your message — please try again or email us directly.
        </p>
      )}
    </form>
  );
}