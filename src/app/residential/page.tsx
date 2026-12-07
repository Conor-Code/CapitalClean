import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading, Eyebrow } from "@/components/Section";
import { ResidentialNavbar } from "@/components/ResidentialNavbar";
import {
  BUSINESS,
  HERO,
  RESIDENTIAL_HERO,
  RESIDENTIAL_SERVICES,
  BEFORE_AFTER,
  GALLERY,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Residential Cleaning in Dublin",
  description:
    "CapitalClean brings the same reliable, high-standard to residential cleaning.",
  alternates: { canonical: "/residential" },
  openGraph: {
    title: "CapitalClean — Residential Cleaning in Dublin",
    description:
      "Reliable, high-standard residential cleaning across Dublin.",
    url: "/residential",
  },
};

function Placeholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  // Swap this for <Image src="/images/..." alt="..." fill className="object-cover" />
  return (
    <div
      className={`flex items-center justify-center text-center text-sm font-semibold uppercase tracking-wide text-white/60 ${className}`}
      style={{ backgroundColor: "#003c6c" }}
    >
      {label}
    </div>
  );
}

export default function ResidentialPage() {
  return (
    <>
      <ResidentialNavbar />

      <Hero
        eyebrow={RESIDENTIAL_HERO.eyebrow}
        title={RESIDENTIAL_HERO.title}
        highlight={RESIDENTIAL_HERO.highlight}
        subtitle={
          <>
            {RESIDENTIAL_HERO.subtitle}{" "}
            <span className="text-black font-semibold">
              {RESIDENTIAL_HERO.emphasis}
            </span>
          </>
        }
        image={
          <Image
            src={HERO.image}
            alt={HERO.imageAlt}
            width={350}
            height={350}
            priority
            className="rounded-xl object-cover"
          />
        }
        actions={[
          { href: "#contact", label: "Get a free quote" },
          { href: "#services", label: "See what we do", variant: "secondary" },
        ]}
      />

      {/* What we do */}
      <div id="services" className="scroll-mt-16">
        {RESIDENTIAL_SERVICES.map((service, index) => (
          <Section
            key={service.slug}
            id={service.slug}
            tone="dark"
            aria-labelledby={`${service.slug}-heading`}
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <Eyebrow>{`0${index + 1}`}</Eyebrow>
                <h2
                  id={`${service.slug}-heading`}
                  className="mt-4 text-3xl font-extrabold uppercase tracking-tight text-black sm:text-4xl"
                >
                  {service.title}
                </h2>
                <p className="mt-5 text-lg text-black">{service.description}</p>
                <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-sm bg-accent text-xs font-black text-white"
                      >
                        ✓
                      </span>
                      <span className="text-sm font-medium text-black">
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
                {service.image ? (
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <Placeholder
                    label={`${service.title} photo`}
                    className="aspect-[4/3]"
                  />
                )}
              </div>
            </div>
          </Section>
        ))}
      </div>

      {/* Our work */}
      <div id="our-work" className="scroll-mt-16">
        <Section aria-labelledby="residential-work-heading">
          <SectionHeading
            id="residential-work-heading"
            eyebrow="Our work"
            title="See the difference."
            intro="A few recent results from our jobs across Dublin."
          />

          <h3 className="mt-12 text-xl font-bold uppercase tracking-tight">
            Before and after
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {BEFORE_AFTER.map((item) => (
              <figure
                key={item.label}
                className="overflow-hidden rounded-md border border-steel/60"
                style={{ backgroundColor: "#003c6c" }}
              >
                <div className="grid grid-cols-2">
                  <div className="relative">
                    {item.before ? (
                      <div className="relative aspect-[3/4]">
                        <Image
                          src={item.before}
                          alt={`${item.alt ?? item.label} (before)`}
                          fill
                          sizes="(max-width: 1024px) 50vw, 17vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <Placeholder label="Before" className="aspect-[3/4]" />
                    )}
                    <span className="absolute left-2 top-2 rounded-sm bg-black/60 px-2 py-1 text-xs font-bold uppercase text-white">
                      Before
                    </span>
                  </div>
                  <div className="relative">
                    {item.after ? (
                      <div className="relative aspect-[3/4]">
                        <Image
                          src={item.after}
                          alt={`${item.alt ?? item.label} (after)`}
                          fill
                          sizes="(max-width: 1024px) 50vw, 17vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <Placeholder label="After" className="aspect-[3/4]" />
                    )}
                    <span className="absolute left-2 top-2 rounded-sm bg-accent px-2 py-1 text-xs font-bold uppercase text-white">
                      After
                    </span>
                  </div>
                </div>
                <figcaption className="p-4 text-sm font-semibold text-white">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>

          <h3 className="mt-16 text-xl font-bold uppercase tracking-tight">
            Gallery
          </h3>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
            {GALLERY.map((item) =>
              item.src ? (
                <div
                  key={item.src}
                  className="relative aspect-square overflow-hidden rounded-md border border-steel/60"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <Placeholder
                  key={item.alt}
                  label={item.alt}
                  className="aspect-square rounded-md border border-steel/60"
                />
              )
            )}
          </div>
        </Section>
      </div>

      {/* Contact */}
      <div id="contact" className="scroll-mt-16">
        <Section tone="dark" aria-labelledby="residential-contact-heading">
          <div
            className="mx-auto max-w-2xl rounded-md border border-steel/60 p-8 text-center text-white"
            style={{ backgroundColor: "#003c6c" }}
          >
            <h2
              id="residential-contact-heading"
              className="text-2xl font-extrabold uppercase tracking-tight"
            >
              Get in touch
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              For packages and quotes, please contact us. We&apos;ll get back to
              you as soon as we can.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex w-full items-center justify-center rounded-sm bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-auto"
              >
                Call {BUSINESS.phone}
              </a>
              <a
                href={BUSINESS.emailHref}
                className="inline-flex w-full items-center justify-center rounded-sm border border-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-auto"
              >
                Email us
              </a>
            </div>
          </div>
        </Section>
      </div>
    </>
  );
}