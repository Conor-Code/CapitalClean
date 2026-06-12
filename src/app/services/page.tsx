import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Detailed commercial cleaning services from CapitalClean: industrial floor cleaning, interior and exterior window cleaning, and grounds maintenance including grass cutting and strimming.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "CapitalClean Services",
    description:
      "Industrial floor cleaning, window cleaning and grounds maintenance — all on a scheduled contract.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Hero
        eyebrow="Our Services"
        title="Everything your site needs,"
        highlight="on one contract."
        subtitle="From the production floor to the front verge, we cover the cleaning and upkeep that keeps a commercial warehouse safe, compliant and presentable."
        size="sm"
        actions={[{ href: "/contact", label: "Request a quote" }]}
      />

      {SERVICES.map((service, index) => (
        <Section
          key={service.slug}
          id={service.slug}
          tone={index % 2 === 0 ? "dark" : "darker"}
          aria-labelledby={`${service.slug}-heading`}
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
              <Eyebrow>{`0${index + 1}`}</Eyebrow>
              <h2
                id={`${service.slug}-heading`}
                className="mt-4 text-3xl font-extrabold uppercase tracking-tight text-bone sm:text-4xl"
              >
                {service.title}
              </h2>
              <p className="mt-5 text-lg text-ash">{service.description}</p>
              <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-sm bg-safety text-xs font-black text-charcoal"
                    >
                      ✓
                    </span>
                    <span className="text-sm font-medium text-bone">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className={`relative overflow-hidden rounded-md border border-steel/60 ${
                index % 2 === 1 ? "lg:order-1" : ""
              }`}
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Section>
      ))}

      <CTASection
        title="Not sure which services you need?"
        body="Book a free site walkthrough and we'll recommend a scope and schedule that fits."
        primaryLabel="Book a walkthrough"
      />
    </>
  );
}
