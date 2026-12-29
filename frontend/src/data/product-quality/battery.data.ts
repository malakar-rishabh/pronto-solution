import type { ProductQuality } from "@/types/product-quality.types";

export const batteryQuality: ProductQuality = {
  title: "Our Batteries",

  features: [
    {
      title: "Reliable Power Backup",
      description:
        "Energy storage solutions for homes and businesses.",
      icon: "battery",
    },
    {
      title: "Energy Efficiency",
      description:
        "Designed for efficient energy storage and usage.",
      icon: "efficiency",
    },
    {
      title: "Long Service Life",
      description:
        "Designed for dependable long-term performance.",
      icon: "energy",
    },
    {
      title: "Easy Maintenance",
      description:
        "Maintenance requirements based on battery type.",
      icon: "maintenance",
    },
    {
      title: "Smart Battery Management",
      description:
        "Intelligent battery management and protection on supported lithium battery models.",
      icon: "shield",
    },
    {
      title: "Remote Monitoring System (RMS)",
      description:
        "Monitor battery charge, voltage, temperature and performance remotely on supported models.",
      icon: "monitoring",
    },
  ],

  specifications: [
    {
      label: "Battery Technology",
      value: "Lead Acid / Lithium",
    },
    {
      label: "Rated Voltage",
      value: "Model Specific",
    },
    {
      label: "Battery Capacity",
      value: "Model Specific",
    },
    {
      label: "Cycle Life",
      value: "Model Specific",
    },
    {
      label: "Application",
      value: "Residential, Commercial & Industrial",
    },
    {
      label: "Installation",
      value: "Based on System Requirements",
    },
  ],

  variants: {
    columns: ["Battery Type", "Application"],

    rows: [
      ["Lead Acid – SMF", "Power Backup"],
      ["Lithium Wall Mount", "Residential"],
      ["Lithium Rack Mount", "Energy Storage"],
      ["Lithium High Voltage", "Industrial"],
      ["Lithium High Capacity", "Customized Solutions"],
      ["Lithium E-Rickshaw", "Electric Mobility"],
    ],
  },

  warranties: [
    {
      duration: "Model Specific",
      title: "Product Warranty",
      description:
        "Warranty coverage according to the selected battery model.",
    },
    {
      duration: "Dedicated",
      title: "Technical Support",
      description:
        "Product guidance and after-sales assistance.",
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