import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get a quote for scheduled commercial warehouse cleaning from CapitalClean. Call, email or send us a message about your site and we'll respond within one working day.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact CapitalClean",
    description:
      "Request a quote for scheduled commercial warehouse cleaning and grounds maintenance.",
    url: "/contact",
  },
};

const DETAILS = [
  { label: "Phone", value: BUSINESS.phone, href: BUSINESS.phoneHref },
  { label: "Email", value: BUSINESS.email, href: BUSINESS.emailHref },
  { label: "Hours", value: BUSINESS.hours },
  { label: "Address", value: BUSINESS.addressLines.join(", ") },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Get In Touch"
        title="Let's build your"
        highlight="cleaning contract."
        subtitle="Tell us about your warehouse and what you need keeping on top of. We'll come out for a free walkthrough and put together a fixed-price schedule — no obligation."
        size="sm"
      />

      <Section tone="darker" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="sr-only">
          Contact details and enquiry form
        </h2>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Details */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-extrabold uppercase tracking-tight text-bone">
              Business details
            </h3>
            <dl className="mt-6 space-y-5">
              {DETAILS.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-bold uppercase tracking-widest text-safety">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-bone">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="transition-colors hover:text-safety"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <MapPlaceholder label="Map showing the CapitalClean depot location" />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-md border border-steel/60 bg-charcoal-light p-6 sm:p-8">
              <h3 className="text-2xl font-extrabold uppercase tracking-tight text-bone">
                Send us a message
              </h3>
              <p className="mt-2 text-sm text-ash">
                Fill in the form and we&apos;ll be in touch within one working
                day.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
