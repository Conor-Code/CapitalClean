export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
] as const;

export const BUSINESS = {
  name: "CapitalClean",
  phone: "089 973 5681",
  phoneHref: "tel:+442031234567",
  email: "info@capitalclean.ie",
  emailHref: "mailto:hello@capitalclean.co.uk",
  hours: "Mon–Fri, Call 9:00am – 5:00pm",
  addressLines: ["Lusk, Dublin"],
  tagline: "Logistic site specialists",
} as const;

export const HERO = {
  eyebrow: "",
  title: "Industrial Care.",
  highlight: "On a schedule you can rely on.",
  image: "/images/Capital_Clean_Logo_Shifted.png",
  imageAlt: "Industrial warehouse being professionally cleaned",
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
    title: "Interiors",
    short:
      "Industrial scrubbing, sweeping and degreasing for warehouse and production floors.",
    description:
      "We provide complete floor cleaning using industrial scrubber-dryers, along with care for carpets and hard flooring. Floor markings and lines are kept defined and visable, while barriers are inspected and repaired as needed. From signage and general housekeeping to painting and surface sanitising, we handle every detail to keep your site compliant, presentable, and safe.",
    features: [
      "Floor Cleaning",
      "Carpets / Hard Carpets",
      "Floor Markings and Lines",
      "Barrier Repair",
      "Signage",
      "Housekeeping",
      "Painting",
      "Surface Sanitising",
    ],
    image: "/images/pexels-floorcleaning.jpg",
    imageAlt:
      "Placeholder image of a clean polished concrete warehouse floor with marked aisles",
  },
  {
    slug: "window-cleaning",
    title: "Exteriors",
    short:
      "Interior and exterior cleaning, with pure water, for a streak-free finish.",
    description:
      "Clean windows improve natural light, first impressions and workplace morale. We clean internal partitions, office glass and external windows up to height using pure-water pole systems, with cherry-picker access arranged where needed. Frames, sills and entrance glass are included on every visit.",
    features: [
      "Interior & Exterior Window Cleaning",
      "Power Washing",
      "Cladding Cleaning",
      "Frames, Sills and Entrances",
      "Painting",
      "Gutters",
      "Yard Upkeep",
      "Dock / Bay Cleaning",
    ],
    image: "/images/pexels-windowcleaning.jpg",
    imageAlt:
      "Placeholder image of a cleaner washing large commercial windows on an industrial unit",
  },
  {
    slug: "grounds-maintenance",
    title: "Grounds",
    short:
      "Grass cutting, strimming and tidy-ups to keep your site frontage sharp.",
    description:
      "First impressions start outside. Our grounds maintenance service keeps your grounds neat, tidy and presentable year-round, with scheduled seasonal visits ensuring consistency whatever the season throws at your site.",
    features: [
      "Grass cutting & lawn upkeep",
      "Edge and verge strimming",
      "Weed control & litter clearance",
      "Car park and perimeter tidying",
    ],
    image: "/images/pexels-groundscleaning.jpg",
    imageAlt:
      "Placeholder image of freshly cut grass and tidy grounds outside a commercial warehouse",
  },
  
];

export const VALUES = [
  {
    title: "Reliability",
    body: "We commit to a schedule and we keep it. The same van, the same faces, every visit.",
  },
  {
    title: "Professionalism",
    body: "Fully insured, uniformed and trained on industrial sites. We work around your operation, not the other way around.",
  },
  {
    title: "Accountability",
    body: "Clear scopes of work and a direct line to the people doing the job. If something's not right, you talk to us.",
  },
];

export const STEPS = [
  {
    title: "Site walkthrough",
    body: "We visit your site, understand your operation and agree on exactly what you need and how often.",
  },
  {
    title: "Schedule",
    body: "We develop a recurring service plan at a fixed  price with no surprises.",
  },
  {
    title: "Premium service",
    body: "Our team arrives according to the schedule and carries out your personalised plan.",
  },
  {
    title: "Ongoing check-ins",
    body: "We communicate with you regularly and can flex the schedule as your site and seasons change.",
  },
];
