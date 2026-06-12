import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { VALUES } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "CapitalClean is a two-person commercial cleaning team built on reliability and professionalism. Learn our story, meet the team and see the values behind every scheduled visit.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About CapitalClean",
    description:
      "A two-person commercial warehouse cleaning team built on reliability and professionalism.",
    url: "/about",
  },
};

const TEAM = [
  {
    name: "Dave Whitmore",
    role: "Founder & Lead Operative",
    bio: "Twenty years on industrial sites before founding CapitalClean. Dave plans every contract scope and is on the tools for the majority of visits.",
    image: "https://picsum.photos/seed/capitalclean-dave/600/600",
    alt: "Placeholder portrait of Dave Whitmore, founder and lead operative",
  },
  {
    name: "Marek Kowalski",
    role: "Operative & Grounds Specialist",
    bio: "Marek leads on grounds maintenance and high-level window work, and keeps the van and equipment in top condition between jobs.",
    image: "https://picsum.photos/seed/capitalclean-marek/600/600",
    alt: "Placeholder portrait of Marek Kowalski, operative and grounds specialist",
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About CapitalClean"
        title="Two people, one van,"
        highlight="and standards that never slip."
        subtitle="We started CapitalClean because commercial sites deserve a cleaning partner who actually turns up — not a faceless contractor who sends a different crew every week."
        size="sm"
      />

      {/* Story */}
      <Section tone="dark" aria-labelledby="story-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="story-heading"
              eyebrow="Our story"
              title="Built on showing up"
            />
            <div className="mt-6 space-y-4 text-ash">
              <p>
                CapitalClean was founded after years of watching facilities
                managers get let down by big contract cleaners — missed visits,
                rotating staff who didn&apos;t know the site, and invoices that
                never quite matched the work.
              </p>
              <p>
                We decided to do the opposite. A small, dedicated team. The same
                two faces every visit. A fixed schedule and a fixed price. No
                call centres, no subcontractors, no excuses.
              </p>
              <p>
                Today we look after warehouses, distribution units and yards
                across London and the South East, handling everything from
                industrial floor scrubbing to grass cutting on the same
                dependable contract.
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-md border border-steel/60">
            <div className="relative aspect-[4/3]">
              <Image
                src="https://picsum.photos/seed/capitalclean-van/900/700"
                alt="Placeholder image of the CapitalClean van parked outside a commercial warehouse unit"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section tone="darker" aria-labelledby="values-heading">
        <SectionHeading
          id="values-heading"
          eyebrow="What we stand for"
          title="Reliability and professionalism, every visit"
          intro="These aren't slogans — they're the reasons our clients stay on contract with us year after year."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="rounded-md border border-steel/60 bg-charcoal p-7"
            >
              <h3 className="text-xl font-bold uppercase tracking-tight text-safety">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section tone="dark" aria-labelledby="team-heading">
        <SectionHeading
          id="team-heading"
          eyebrow="Meet the team"
          title="The people in the van"
          intro="When you book CapitalClean, these are the two people who'll be on your site."
        />
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {TEAM.map((member) => (
            <article
              key={member.name}
              className="flex flex-col gap-6 rounded-md border border-steel/60 bg-charcoal-light p-6 sm:flex-row"
            >
              <div className="relative h-40 w-full flex-shrink-0 overflow-hidden rounded-md bg-charcoal-lighter sm:h-32 sm:w-32">
                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 128px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold uppercase tracking-tight text-bone">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-safety">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ash">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CTASection
        title="Want a cleaning partner that sticks around?"
        body="Let's talk about your site and build a contract around it."
      />
    </>
  );
}
