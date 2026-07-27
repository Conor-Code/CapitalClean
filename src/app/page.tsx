import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";
import { HERO, SERVICES, STEPS, VALUES } from "@/lib/site";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Commercial Warehouse Cleaning on a Schedule",
  description:
    "CapitalClean keeps commercial warehouses spotless with scheduled contract visits — floor cleaning, window cleaning and grounds maintenance from a reliable team.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "CapitalClean — Commercial Warehouse Cleaning on a Schedule",
    description:
      "Scheduled contract cleaning for commercial warehouses: floors, windows and grounds maintenance you can rely on.",
    url: "/",
  },
};

const STATS = [
  { value: "20+ Years", label: "keeping businesses audit complient" },
  { value: "100%", label: "Service Guarentee" },
  { value: "7 Days a Week", label: "Early starts, late nights, emergency callouts" },
];

export default function HomePage() {
  return (
    <>
      <Hero
      eyebrow={HERO.eyebrow}
      title={HERO.title}
      highlight={HERO.highlight}
      subtitle={
        <>
          As logistics site specialists, we deliver audit compliance, preventative maintenance, and commercial cleaning services tailored to spaces of all sizes. {" "}
          <span className="text-black font-semibold">
            From warehouses to office units, we adapt our approach to suit each site.
          </span>
        </>
      }
      image={
        <Image
          src={HERO.image}
          alt={HERO.imageAlt}
          width={700}
          height={700}
          priority
          className="rounded-xl object-cover"
        />
      }
      actions={[
        { href: "/contact", label: "Request a quote" },
        { href: "/services", label: "View services", variant: "secondary" },
      ]}
    />

      {/* Stats band */}
      <section className="border-b border-steel/60 bg-navy-light">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-2 py-8 text-center sm:py-10">
              <p className="text-3xl font-black text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-white sm:text-sm">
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
          eyebrow=""
          title="what we do."
          intro="Whether it's inside, outside, once-off or routine Capital Clean is trusted across Dublin’s commercial sector to keep workplaces clean, safe, and up to standard."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <CTASection
        title="Have something else in mind?"
        body="For individualised services, contact us."
        primaryLabel="Get in touch"
      />

      {/* How it works */}
      <Section aria-labelledby="how-heading">
        <SectionHeading
          id="how-heading"
          eyebrow="How it works"
          title="Scheduled  visits."
          intro="We're built around recurring contracts. You agree a scope and a schedule, then we handle the rest."
        />
        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-md border border-steel/60 p-6"
              style={{ backgroundColor: '#003c6c' }}
            >
              <span className="text-5xl font-black text-white/80">
                {String(index + 1)}
              </span>
              <h3 className="mt-3 text-xl font-bold uppercase tracking-tight text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-m leading-relaxed text-white">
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
              title="A team that takes it personally."
              intro="CapitalClean is built on an outstanding reputaition for treating each job with respect and striving for perfection each time."
            />
          </div>
          <ul className="space-y-6">
            {VALUES.map((value) => (
              <li
                key={value.title}
                className="flex gap-4 rounded-md border border-steel/60 p-6"
                style={{ backgroundColor: '#003c6c' }}
              >
                <span
                  aria-hidden
                  className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-sm bg-accent font-black text-white"
                >
                  ✓
                </span>
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-tight text-white">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-white">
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
