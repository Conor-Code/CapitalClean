import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { MapPlaceholder } from "@/components/MapPlaceholder";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "CapitalClean provides scheduled commercial cleaning across London and the South East, covering East London, Essex, Kent and the M25 corridor. Check if we cover your warehouse.",
  alternates: { canonical: "/locations" },
  openGraph: {
    title: "CapitalClean Service Areas",
    description:
      "Scheduled commercial warehouse cleaning across London and the South East.",
    url: "/locations",
  },
};

const AREAS = [
  {
    region: "East & Central London",
    places: ["Stratford", "Barking", "Newham", "Hackney Wick", "Docklands"],
  },
  {
    region: "Essex",
    places: ["Romford", "Basildon", "Thurrock", "Dagenham", "Brentwood"],
  },
  {
    region: "Kent & South East",
    places: ["Dartford", "Gravesend", "Bromley", "Sidcup", "Erith"],
  },
  {
    region: "M25 Corridor",
    places: ["Enfield", "Watford", "Croydon", "Purfleet", "Rainham"],
  },
];

export default function LocationsPage() {
  return (
    <>
      <Hero
        eyebrow="Service Areas"
        title="Covering London"
        highlight="and the South East."
        subtitle="We're based in East London and run a tight patch so we can keep our scheduled commitments. If you're inside the M25 corridor or the surrounding home counties, we can almost certainly help."
        size="sm"
        actions={[{ href: "/contact", label: "Check your postcode" }]}
      />

      <Section tone="dark" aria-labelledby="map-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <SectionHeading
              id="map-heading"
              eyebrow="Where we work"
              title="A focused local patch"
              intro="Staying local is how we guarantee our schedules. We'd rather cover a tight area brilliantly than spread thin and start missing visits."
            />
            <p className="mt-6 text-sm text-ash">
              Outside these areas? It&apos;s still worth asking — for larger
              contracts we can travel further. Get in touch with your postcode
              and we&apos;ll let you know.
            </p>
          </div>
          <div className="lg:col-span-3">
            <MapPlaceholder label="Service area map of London and the South East" />
          </div>
        </div>
      </Section>

      <Section tone="darker" aria-labelledby="areas-heading">
        <SectionHeading
          id="areas-heading"
          eyebrow="Towns we cover"
          title="Areas served"
          intro="A selection of the towns and districts on our regular routes. The list isn't exhaustive — just ask."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area) => (
            <div
              key={area.region}
              className="rounded-md border border-steel/60 bg-charcoal p-6"
            >
              <h3 className="text-lg font-bold uppercase tracking-tight text-safety">
                {area.region}
              </h3>
              <ul className="mt-4 space-y-2">
                {area.places.map((place) => (
                  <li
                    key={place}
                    className="flex items-center gap-2 text-sm text-ash"
                  >
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-safety" />
                    {place}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Is your site on our patch?"
        body="Send us your postcode and we'll confirm coverage and scheduling within one working day."
        primaryLabel="Check coverage"
      />
    </>
  );
}
