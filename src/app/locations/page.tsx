import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { MapEmbed} from "@/components/MapPlaceholder";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "",
  alternates: { canonical: "/locations" },
  openGraph: {
    title: "CapitalClean Service Areas",
    description:
      "",
    url: "/locations",
  },
};

const AREAS = [
  {
    region: "North Dublin",
    places: ["Swords", "Skerries", "Lusk", "Rush", "Balbriggan"],
  },
  {
    region: "South Dublin",
    places: ["Tallaght", "Dundrum", "Sandyford", "Dún Laoghaire", "Stillorgan"],
  },
  {
    region: "Dublin City Centre",
    places: [
      "Temple Bar",
      "Smithfield",
      "Docklands",
      "Stoneybatter",
      "Portobello",
    ],
  },
  {
    region: "Greater Dublin",
    places: [
      "Malahide",
      "Howth",
      "Bray",
      "Leixlip",
      "Maynooth",
    ]
  },
];

export default function LocationsPage() {
  return (
    <>
      <Hero
        eyebrow="Service Areas"
        title="We cover all over"
        highlight="Dublin."
        subtitle="We're based in North Dublin and run all over the greater Dublin area so we can keep our scheduled commitments."
        size="sm"
        actions={[{ href: "/contact", label: "Check your postcode" }]}
      />

      <Section tone="dark" aria-labelledby="areas-heading">
        <SectionHeading
          id="areas-heading"
          eyebrow="Towns we cover"
          title="Areas served"
          intro="A selection of the towns and districts on our regular routes. If your location isn't mentioned - just ask."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area) => (
            <div
              key={area.region}
              className="rounded-md border border-steel/60 bg-navy p-6"
            >
              <h3 className="text-lg font-bold uppercase tracking-tight text-accent">
                {area.region}
              </h3>
              <ul className="mt-4 space-y-2">
                {area.places.map((place) => (
                  <li
                    key={place}
                    className="flex items-center gap-2 text-sm text-black"
                  >
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {place}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Are you within our operating range?"
        body="Send us your postcode and we'll confirm coverage and scheduling within one working day."
        primaryLabel="Check coverage"
      />
    </>
  );
}
