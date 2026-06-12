import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";
import { SERVICES, STEPS, VALUES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Commercial Warehouse Cleaning on a Schedule",
  description:
    "CapitalClean keeps commercial warehouses spotless with scheduled contract visits — floor cleaning, window cleaning and grounds maintenance from a reliable two-person team.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "CapitalClean — Commercial Warehouse Cleaning on a Schedule",
    description:
      "Scheduled contract cleaning for commercial warehouses: floors, windows and grounds maintenance you can rely on.",
    url: "/",
  },
};

const STATS = [
  { value: "100%", label: "Contracted, scheduled visits" },
  { value: "2", label: "Dedicated team members, every visit" },
  { value: "6am", label: "Early starts around your operation" },
  { value: "0", label: "No-shows or surprise invoices" },
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Commercial Warehouse Cleaning"
        title="Industrial-grade cleaning,"
        highlight="on a schedule you can rely on."
        subtitle="CapitalClean is a dedicated two-person team keeping commercial warehouses, units and yards spotless through scheduled contract visits — floors, windows and grounds, handled."
        actions={[
          { href: "/contact", label: "Request a quote" },
          { href: "/services", label: "View services", variant: "secondary" },
        ]}
      />

      {/* Stats band */}
      <section className="border-b border-steel/60 bg-charcoal-light">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-2 py-8 text-center sm:py-10">
              <p className="text-3xl font-black text-safety sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-ash sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Services overview */}
      <Section tone="dark" aria-labelledby="services-heading">
        <SectionHeading
          id="services-heading"
          eyebrow="What we do"
          title="Three services, one dependable van"
          intro="We focus on the cleaning and upkeep that keeps an industrial site running — and we do it on a fixed, recurring schedule."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section tone="darker" aria-labelledby="how-heading">
        <SectionHeading
          id="how-heading"
          eyebrow="How it works"
          title="Scheduled contract visits, not one-off call-outs"
          intro="We're built around recurring contracts. You agree a scope and a schedule once, then we handle the rest — week in, week out."
        />
        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-md border border-steel/60 bg-charcoal p-6"
            >
              <span className="text-5xl font-black text-safety/30">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-bold uppercase tracking-tight text-bone">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ash">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Why us */}
      <Section tone="dark" aria-labelledby="why-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="why-heading"
              eyebrow="Why CapitalClean"
              title="A small team that takes it personally"
              intro="When you hire us, you get the same two people every visit — not a rotating roster of subcontractors. That's how standards stay high and nothing slips."
            />
          </div>
          <ul className="space-y-6">
            {VALUES.map((value) => (
              <li
                key={value.title}
                className="flex gap-4 rounded-md border border-steel/60 bg-charcoal-light p-6"
              >
                <span
                  aria-hidden
                  className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-sm bg-safety font-black text-charcoal"
                >
                  ✓
                </span>
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-tight text-bone">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ash">
                    {value.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
