import type { Service } from "@/types/service.types";

export const services: Service[] = [
  {
    id: 1,
    title: "Batteries",
    slug: "lithium-batteries",
    description:
      "Reliable and efficient lithium-ion battery solutions for backup and storage.",
    image: "/images/services/lithium-battery.webp",
    icon: "battery",
    href: "/services/lithium-batteries",
  },
  {
    id: 2,
    title: "Inverters",
    slug: "solar-inverters",
    description:
      "Efficient and smart solar inverters for residential, commercial and industrial use.",
    image: "/images/services/solar-inverter.webp",
    icon: "inverter",
  },
  {
    id: 3,
    title: "Power Plants",
    slug: "solar-power-plants",
    description:
      "End-to-end solar power plant solutions for long-term, clean and reliable energy.",
    image: "/images/services/solar-power-plant.webp",
    icon: "solar",
  },
  {
    id: 4,
    title: "Street Lights",
    slug: "solar-street-lights",
    description:
      "Energy-efficient and durable solar street lighting solutions.",
    image: "/images/services/solar-street-light.webp",
    icon: "streetlight",
  },
  {
    id: 5,
    title: "Solar Pumps",
    slug: "solar-pumps",
    description:
      "Clean and cost-effective solar solutions for your home.",
    image: "/images/services/residential-solar.webp",
    icon: "home",
  },
  {
    id: 6,
    title: "Commercial & Industrial Solar",
    slug: "commercial-solar",
    description:
      "Scalable and reliable solar solutions for businesses and industries.",
    image: "/images/services/commercial-solar.webp",
    icon: "factory",
  },
];