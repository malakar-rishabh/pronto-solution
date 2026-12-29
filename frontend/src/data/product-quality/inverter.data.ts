import type { ProductQuality } from "@/types/product-quality.types";

export const inverterQuality: ProductQuality = {
  title: "Our Solar Inverters",

  features: [
    {
      title: "Power Conversion",
      description:
        "Converts DC energy into usable AC electricity.",
      icon: "efficiency",
    },
    {
      title: "System Protection",
      description:
        "Protection features based on the inverter model.",
      icon: "shield",
    },
    {
      title: "Smart Energy Management",
      description:
        "Optimized energy usage for solar applications.",
      icon: "energy",
    },
    {
      title: "Reliable Performance",
      description:
        "Designed for dependable power conversion.",
      icon: "maintenance",
    },
    {
      title: "Solar Compatibility",
      description:
        "Supports compatible solar power systems.",
      icon: "weather",
    },
    {
      title: "Remote Monitoring System (RMS)",
      description:
        "Monitor solar generation, energy consumption and inverter performance remotely on supported models.",
      icon: "monitoring",
    },
  ],

  specifications: [
    {
      label: "Inverter Type",
      value: "On-Grid / Off-Grid / Hybrid",
    },
    {
      label: "Rated Power",
      value: "Model Specific",
    },
    {
      label: "Input Voltage",
      value: "Model Specific",
    },
    {
      label: "Output Voltage",
      value: "Model Specific",
    },
    {
      label: "Conversion Efficiency",
      value: "Model Specific",
    },
    {
      label: "Application",
      value: "Residential, Commercial & Industrial",
    },
  ],

  variants: {
    columns: ["Inverter Type", "Application"],

    rows: [
      ["On-Grid Inverter", "Grid Connected Solar"],
      ["Off-Grid Inverter", "Independent Power"],
      ["Hybrid Inverter", "Solar & Battery Backup"],
    ],
  },

  warranties: [
    {
      duration: "Model Specific",
      title: "Product Warranty",
      description:
        "Warranty according to manufacturer terms.",
    },
    {
      duration: "Dedicated",
      title: "Technical Assistance",
      description:
        "Installation guidance and after-sales support.",
    },
  ],

  // Add only verified product certifications.
  certifications: [
    {
      name: "TÜV Certified",
      description: "International quality and safety standards.",
      image: "/images/certifications/tuv.jpg",
      href: "https://www.tuv.com/",
    },
    {
      name: "BIS Certified",
      description: "Indian quality and safety standards.",
      image: "/images/certifications/bis.png",
      href: "https://www.bis.gov.in/",
    },
    {
      name: "ISO 9001:2015",
      description: "Quality management system certification.",
      image: "/images/certifications/iso.png",
      href: "https://www.iso.org/",
    },
    {
      name: "ISO 9001:2015",
      description: "Conformité Européenne",
      image: "/images/certifications/ce.png",
      href: "https://www.cea.nic.in/",
    },
    {
      name: "ISO 9001:2015",
      description: "Conformité Européenne",
      image: "/images/certifications/govt.jpg",
      href: "https://www.cea.nic.in/",
    },
    {
      name: "ISO 9001:2015",
      description: "Conformité Européenne",
      image: "/images/certifications/es.jpg",
      href: "https://www.cea.nic.in/",
    },
  ],
};