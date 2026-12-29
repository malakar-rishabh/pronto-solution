import type { Service } from "@/types/service.types";

export const services: Service[] = [
  {
    id: 1,
    title: "Batteries",
    slug: "lithium-batteries",
    description:
      "Reliable and efficient lithium-ion battery solutions for backup and storage.",
    image: "/images/services/lithium-battery.png",
    icon: "battery",
    href: "/services/lithium-batteries",
  },
  {
    id: 2,
    title: "Inverters",
    slug: "solar-inverters",
    description:
      "Efficient and smart solar inverters for residential, commercial and industrial use.",
    image: "/images/services/solar-inverter.png",
    icon: "inverter",
  },
  {
    id: 3,
    title: "Residential Solar",
    slug: "solar-power-plants",
    description:
      "End-to-end solar power plant solutions for long-term, clean and reliable energy.",
    image: "/images/services/residential-solar.png",
    icon: "home",
  },
  {
    id: 4,
    title: "Street Lights",
    slug: "solar-street-lights",
    description:
      "Energy-efficient and durable solar street lighting solutions.",
    image: "/images/services/solar-street-light.png",
    icon: "streetlight",
  },
  {
    id: 5,
    title: "Solar Pumps",
    slug: "solar-pumps",
    description:
      "Clean and cost-effective solar solutions for your home.",
    image: "/images/services/solar-pumps.png",
    icon: "home",
  },
  {
    id: 6,
    title: "Commercial & Industrial Solar",
    slug: "commercial-solar",
    description:
      "Scalable and reliable solar solutions for businesses and industries.",
    image: "/images/services/commercial-solar.png",
    icon: "factory",
  },
];