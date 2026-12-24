
export interface Battery {
  id: number;
  title: string;
  description: string;
  image: string;
  href: string;
}

export const batteries: Battery[] = [
  {
    id: 1,
    title: "Lead Acid – SMF",
    description: "Maintenance-free and reliable.",
    image: "/images/batteries/Lead-Acid.png",
    href: "/services/lithium-batteries",
  },
//   {
//     id: 2,
//     title: "Lithium Mall Mount",
//     description: "A trusted and durable option.",
//     image: "/images/batteries/lead-acid-battery.webp",
//     href: "/services/lithium-batteries",
//   },
  {
    id: 3,
    title: "Lithium Wall Mount",
    description:
      "Space-saving battery for modern homes.",
    image: "/images/batteries/Lithium-Wall-Mount.png",
    href: "/services/lithium-batteries",
  },
//   {
//     id: 4,
//     title: "LiFePO4 ESS",
//     description:
//       "Safe, efficient and long-life energy storage.",
//     image: "/images/batteries/lifepo4-ess.webp",
//     href: "/services/lithium-batteries",
//   },
  {
    id: 5,
    title: "Lithium Rack Mount (ESS)",
    description:
      "Modular and scalable storage for higher needs.",
    image: "/images/batteries/Lithium-High-Capacity-customize-soltuion.png",
    href: "/services/lithium-batteries",
  },
//   {
//     id: 6,
//     title: "LiFePO4 Energy Storage System",
//     description:
//       "Complete storage solution for stable power.",
//     image: "/images/batteries/lifepo4-energy-storage.webp",
//     href: "/services/lithium-batteries",
//   },
  {
    id: 7,
    title: "Lithium High Voltage",
    description:
      "High performance for large and demanding loads.",
    image: "/images/batteries/Lithium-High-Voltage.png",
    href: "/services/lithium-batteries",
  },
  {
    id: 8,
    title: "Lithium High Capacity – Customize Solution",
    description:
      "Custom-built battery systems for your specific needs.",
    image: "/images/batteries/Lithium-High-Capacity-customize-soltuion.png",
    href: "/contact",
  },
  {
    id: 9,
    title: "Lithium Battery E-Rickshaw",
    description:
      "Reliable and efficient lithium-ion battery solutions for backup and storage.",
    image: "/images/batteries/Pronto-Heavy-Duty-E-Rickshaw-Battery-6.png",
    href: "/services/lithium-batteries",

  }
];
