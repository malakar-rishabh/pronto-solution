import type {
  Solution,
  SolutionBenefit,
} from "@/types/solution.types";

export const solutions: Solution[] = [
  {
    id: 1,
    title: "For My Home",
    description:
      "Reduce electricity bills and enjoy reliable power.",
    image: "/images/solutions/home.webp",
    href: "/services/residential-solar",
    icon: "home",
  },
  {
    id: 2,
    title: "For My Business",
    description:
      "Reduce operating costs with smart energy.",
    image: "/images/solutions/business.webp",
    href: "/services/commercial-solar",
    icon: "business",
  },
  {
    id: 3,
    title: "For My Industry",
    description:
      "Reliable power for large-scale operations.",
    image: "/images/solutions/industry.webp",
    href: "/services/commercial-solar",
    icon: "industry",
  },
  {
    id: 4,
    title: "For Outdoor Lighting",
    description:
      "Efficient and sustainable solar lighting.",
    image: "/images/solutions/outdoor-lighting.webp",
    href: "/services/solar-street-lights",
    icon: "lighting",
  },
];

export const solutionBenefits: SolutionBenefit[] = [
  {
    id: 1,
    title: "Clean &",
    subtitle: "Green Energy",
    icon: "leaf",
  },
  {
    id: 2,
    title: "Reliable &",
    subtitle: "Safe Solutions",
    icon: "shield",
  },
  {
    id: 3,
    title: "Cost-Effective",
    subtitle: "& High ROI",
    icon: "rupee",
  },
  {
    id: 4,
    title: "Expert Team",
    subtitle: "& Support",
    icon: "users",
  },
];