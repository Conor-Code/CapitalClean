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

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About CapitalClean"
        title="Standards that never slip."
        highlight=""
        subtitle="We started CapitalClean because commercial sites deserve a cleaning partner who knows their site and can deliver to a consistent standard everytime."
        size="sm"
      />

      {/* Story */}
      <Section tone="dark" aria-labelledby="story-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="story-heading"
              eyebrow=""
              title="Built on showing up"
            />
            <div className="mt-6 space-y-4 text-black">
              <p>
                We work closely with businesses of all sizes to deliver cleaning solutions tailored to their specific needs. 
                From warehouses and logistics hubs to office units, retail spaces, and healthcare facilities, we adapt our approach to suit each site. 
                Whether it’s audit compliance, preventative maintenance, or routine exterior cleaning, 
                Capital Clean is trusted across Dublin’s commercial sector to keep workplaces clean, safe, and up to standard.
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-md border border-steel/60">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/Capital_Clean_Logo_Shifted.png"
                alt="Placeholder image of the CapitalClean van parked outside a commercial warehouse unit"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </Section>
      <CTASection
        title="Want a cleaning partner that sticks around?"
        body="Let's talk about your site and build a contract around it."
      />
    </>
  );
}
