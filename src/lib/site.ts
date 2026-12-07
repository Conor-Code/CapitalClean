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
  phoneHref: "tel:+353899735681",
  email: "info@capitalclean.ie",
  emailHref: "mailto:info@capitalclean.ie",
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
      "We provide complete floor cleaning using industrial scrubber-dryers, along with care for carpets and hard flooring. Floor markings and lines are kept defined and visible, while barriers are inspected and repaired as needed. From signage and general housekeeping to painting and surface sanitising, we handle every detail to keep your site compliant, presentable, and safe.",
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
    body: "We develop a recurring service plan at a fixed price with no surprises.",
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

/* ---------- Residential ---------- */

export const RESIDENTIAL_HERO = {
  eyebrow: "Residential cleaning",
  title: "Fresh outside,",
  highlight: "every season.",
  subtitle:
    "A reliable, trusted team focused on keeping your residence in top shape. Windows, driveways, gutters, power washing and garden work.",
  emphasis: "Good, fair prices and a finish you'll notice.",
} as const;

export type ResidentialService = {
  slug: string;
  title: string;
  description: string;
  features: string[];
  image?: string; // file lives in public/images
  imageAlt?: string;
};

export const RESIDENTIAL_SERVICES: ResidentialService[] = [
  {
    slug: "windows",
    title: "Windows",
    image: "/images/res-windows.jpg",
    imageAlt: "Freshly cleaned windows on a Dublin home",
    description:
      "Clean windows make your whole home look brighter and better cared for. We leave glass and frames spotless, whether it's a one-off or a regular visit.",
    features: [
      "Streak-free glass, inside and out",
      "Frames and sills wiped down",
      "Conservatories and patio doors",
      "One-off or regular visits",
    ],
  },
  {
    slug: "gutters",
    title: "Gutters",
    image: "/images/res-gutters.jpg",
    imageAlt: "Gutters cleared of leaves and debris",
    description:
      "Blocked gutters can lead to leaks, damp and costly repairs. We clear them out thoroughly so water flows away from your home as it should.",
    features: [
      "Leaves and debris cleared",
      "Downpipes checked and flushed",
      "Annual or seasonal visits",
      "Cracks and damage repaired",
    ],
  },
  {
    slug: "landscaping",
    title: "Landscaping",
    image: "/images/res-landscaping.jpg",
    imageAlt: "Freshly power washed driveway and tidy garden",
    description:
      "From power washing driveways to tidying overgrown gardens, we bring your outdoor space back to its best and help keep it that way.",
    features: [
      "Driveway and patio power washing",
      "Weeding and garden tidying",
      "Grass cutting and strimming",
      "Hedge and shrub trimming",
    ],
  },
];

export type BeforeAfter = {
  label: string;
  before?: string; // e.g. "/images/driveway-before.jpg"
  after?: string;
  alt?: string;
};

export const BEFORE_AFTER: BeforeAfter[] = [
  {
    label: "Pallet Clean up",
    before: "/images/pallets-before.jpeg",
    after: "/images/pallets-after.jpeg",
    alt: "Pallet cleanup before and after",
  },
  {
    label: "Front Garden Clean up",
    before: "/images/garden-before.jpeg",
    after: "/images/garden-after.jpeg",
    alt: "Front garden before and after clean up",
  },
  {
    label: "Bin Area Clean up",
    before: "/images/cage-before.jpeg",
    after: "/images/cage-after.jpeg",
    alt: "Bin area before and after clean up",
  },
];

export type GalleryItem = { src?: string; alt: string };

export const GALLERY: GalleryItem[] = [
  { src: "/images/back-garden.jpeg", alt: "back garden" },
  { src: "/images/lawn-mowing.jpeg", alt: "lawn-mowing" },
  { src: "/images/powerwash.jpeg", alt: "powerwash" },
  { src: "/images/powerwash-2.jpeg", alt: "powerwash 2" },
  { src: "/images/window-cleaning.jpeg", alt: "window cleaning" },
  { src: "/images/front-garden.jpeg", alt: "front garden" },
];