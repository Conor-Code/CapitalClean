export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
] as const;

export const BUSINESS = {
  name: "CapitalClean",
  phone: "0203 123 4567",
  phoneHref: "tel:+442031234567",
  email: "hello@capitalclean.co.uk",
  emailHref: "mailto:hello@capitalclean.co.uk",
  hours: "Mon–Fri, 6:00am – 6:00pm",
  addressLines: ["Unit 12, Crossway Industrial Estate", "London, E16 2AB"],
  tagline: "Scheduled commercial cleaning that shows up.",
} as const;

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
};

export const SERVICES: Service[] = [
  {
    slug: "floor-cleaning",
    title: "Floor Cleaning",
    short:
      "Industrial scrubbing, sweeping and degreasing for warehouse and production floors.",
    description:
      "Warehouse floors take a beating from forklifts, pallets and foot traffic. We use ride-on and walk-behind scrubber-dryers to lift ground-in dirt, tyre marks and grease, leaving safe, slip-resistant surfaces. Line markings and loading bays are kept clear so your operation stays compliant and productive.",
    features: [
      "Mechanical scrubbing & drying",
      "Degreasing of production areas",
      "Tyre-mark and scuff removal",
      "Loading bay and aisle upkeep",
    ],
    image: "https://picsum.photos/seed/capitalclean-floor/800/600",
    imageAlt:
      "Placeholder image of a clean polished concrete warehouse floor with marked aisles",
  },
  {
    slug: "window-cleaning",
    title: "Window Cleaning",
    short:
      "Interior and exterior glazing, including high-level and roller-shutter glass.",
    description:
      "Clean glazing improves natural light, first impressions and workplace morale. We clean internal partitions, office glass and external windows up to height using pure-water pole systems, with cherry-picker access arranged where needed. Frames, sills and entrance glass are included on every visit.",
    features: [
      "Interior & exterior glazing",
      "Pure-water pole reach-and-wash",
      "High-level access on request",
      "Frames, sills and entrance doors",
    ],
    image: "https://picsum.photos/seed/capitalclean-window/800/600",
    imageAlt:
      "Placeholder image of a cleaner washing large commercial windows on an industrial unit",
  },
  {
    slug: "grounds-maintenance",
    title: "Grounds Maintenance",
    short:
      "Grass cutting, strimming and tidy-ups to keep your site frontage sharp.",
    description:
      "The outside of your unit is the first thing clients and staff see. Our grounds service covers grass cutting, edge strimming, weed control and litter clearance across car parks, verges and perimeters. Seasonal visits are scheduled so kerb appeal stays consistent all year round.",
    features: [
      "Grass cutting & lawn upkeep",
      "Edge and verge strimming",
      "Weed control & litter clearance",
      "Car park and perimeter tidying",
    ],
    image: "https://picsum.photos/seed/capitalclean-grounds/800/600",
    imageAlt:
      "Placeholder image of freshly cut grass and tidy grounds outside a commercial warehouse",
  },
];

export const VALUES = [
  {
    title: "Reliability",
    body: "We commit to a schedule and we keep it. The same van, the same faces, every visit — no chasing, no no-shows.",
  },
  {
    title: "Professionalism",
    body: "Fully insured, uniformed and trained on industrial sites. We work around your operation, not the other way around.",
  },
  {
    title: "Accountability",
    body: "Clear scopes of work and a direct line to the people doing the job. If something's not right, you talk to us, not a call centre.",
  },
];

export const STEPS = [
  {
    title: "Site walkthrough",
    body: "We visit your warehouse, understand your operation and agree exactly what needs cleaning and how often.",
  },
  {
    title: "Fixed schedule",
    body: "You get a recurring visit plan — weekly, fortnightly or monthly — at a fixed contract price with no surprises.",
  },
  {
    title: "We just turn up",
    body: "Our two-person team arrives in the van on the agreed days and works through the scope, every single time.",
  },
  {
    title: "Ongoing check-ins",
    body: "We review the contract with you regularly and flex the schedule as your site and seasons change.",
  },
];
