import type { SolutionDetail } from "@/types/solution.types";

const commonBenefits: SolutionDetail["benefits"] = [
  {
    title: "Lower",
    subtitle: "Electricity Bills",
    icon: "leaf",
  },
  {
    title: "Reliable",
    subtitle: "Power Backup",
    icon: "shield",
  },
  {
    title: "Clean &",
    subtitle: "Green Energy",
    icon: "energy",
  },
];

const solarProduct = {
  id: 1,
  title: "Residential Solar System",
  description:
    "Generate clean power for your home and reduce electricity bills.",
  image: "/images/services/solar-panel.webp",
  href: "/services/residential-solar",
  buttonText: "Explore Solar Solutions",
};

const batteryProduct = {
  id: 2,
  title: "Home Battery (Lithium)",
  description:
    "Store solar power and enjoy uninterrupted electricity during outages.",
  image: "/images/services/lithium-battery.webp",
  href: "/services/lithium-batteries",
  buttonText: "Explore Batteries",
};

const inverterProduct = {
  id: 3,
  title: "Solar Inverters",
  description:
    "High-efficiency inverters for smart and stable power.",
  image: "/images/services/solar-inverter.webp",
  href: "/services/solar-inverters",
  buttonText: "Explore Inverters",
};

export const solutionDetails: SolutionDetail[] = [
  {
    slug: "home",
    title: "For My",
    highlight: "Home",
    description:
      "Clean, reliable and cost-effective energy solutions for your home. Power your everyday life with solar, batteries and inverters from Pronto Solutions.",

    image: "/images/solutions/home.webp",
    icon: "home",

    benefits: commonBenefits,

    productsTitle: "Our Home Solutions",

    products: [
      solarProduct,
      batteryProduct,
      inverterProduct,
    ],

    quoteTitle: "Get a Home Solution Quote",
  },

  {
    slug: "business",
    title: "For My",
    highlight: "Business",
    description:
      "Reduce operating costs and keep your business running with reliable and intelligent energy solutions from Pronto Solutions.",

    image: "/images/solutions/business.webp",
    icon: "business",

    benefits: commonBenefits,

    productsTitle: "Our Business Solutions",

    products: [
      {
        ...solarProduct,
        title: "Commercial Solar System",
        description:
          "Reduce business electricity expenses with efficient solar systems.",
        href: "/services/commercial-solar",
      },
      {
        ...batteryProduct,
        title: "Commercial Battery Storage",
        description:
          "Reliable energy storage for uninterrupted business operations.",
      },
      {
        ...inverterProduct,
        title: "Commercial Inverters",
      },
    ],

    quoteTitle: "Get a Business Solution Quote",
  },

  {
    slug: "industry",
    title: "For My",
    highlight: "Industry",
    description:
      "Power large-scale industrial operations with efficient solar power plants, advanced battery storage and reliable power systems.",

    image: "/images/solutions/industry.webp",
    icon: "industry",

    benefits: commonBenefits,

    productsTitle: "Our Industrial Solutions",

    products: [
      {
        ...solarProduct,
        title: "Industrial Solar Power",
        description:
          "High-capacity solar solutions for industrial energy requirements.",
        href: "/services/commercial-solar",
      },
      {
        ...batteryProduct,
        title: "Industrial Energy Storage",
        description:
          "Advanced battery storage for large-scale operations.",
      },
      {
        ...inverterProduct,
        title: "Industrial Power Systems",
      },
    ],

    quoteTitle: "Get an Industrial Solution Quote",
  },

  {
    slug: "outdoor-lighting",
    title: "For Outdoor",
    highlight: "Lighting",
    description:
      "Illuminate roads, gardens, public spaces and commercial areas with efficient and sustainable solar lighting solutions.",

    image: "/images/solutions/outdoor-lighting.webp",
    icon: "lighting",

    benefits: [
      {
        title: "Low",
        subtitle: "Operating Costs",
        icon: "rupee",
      },
      {
        title: "Reliable",
        subtitle: "Outdoor Lighting",
        icon: "shield",
      },
      {
        title: "Clean &",
        subtitle: "Green Energy",
        icon: "energy",
      },
    ],

    productsTitle: "Our Outdoor Lighting Solutions",

    products: [
      {
        id: 1,
        title: "Solar Street Lights",
        description:
          "Efficient solar lighting for roads and public spaces.",
        image: "/images/services/solar-street-light.webp",
        href: "/services/solar-street-lights",
        buttonText: "Explore Street Lights",
      },
      {
        ...batteryProduct,
        title: "Solar Lighting Batteries",
        description:
          "Reliable battery storage for outdoor lighting systems.",
      },
    ],

    quoteTitle: "Get an Outdoor Lighting Quote",
  },
];

export function getSolutionDetails(slug: string) {
  return solutionDetails.find(
    (solution) => solution.slug === slug
  );
}