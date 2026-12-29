import type { ProductQuality } from "@/types/product-quality.types";

export const streetLightQuality: ProductQuality = {
  title: "Our Solar Street Lights",

  features: [
    {
      title: "Solar Powered",
      description:
        "Uses solar energy for outdoor illumination.",
      icon: "weather",
    },
    {
      title: "Energy Efficient",
      description:
        "LED lighting for efficient energy consumption.",
      icon: "efficiency",
    },
    {
      title: "Outdoor Protection",
      description:
        "Designed for outdoor lighting applications.",
      icon: "shield",
    },
    {
      title: "Battery Backup",
      description:
        "Stores solar energy for nighttime operation.",
      icon: "battery",
    },
    {
      title: "Easy Maintenance",
      description:
        "Designed for convenient servicing.",
      icon: "maintenance",
    },
    {
      title: "Remote Monitoring System (RMS)",
      description:
        "Remotely monitor lighting status, battery health and system performance on supported models.",
      icon: "monitoring",
    },
  ],

  specifications: [
    {
      label: "Lighting Technology",
      value: "LED",
    },
    {
      label: "Rated Wattage",
      value: "Model Specific",
    },
    {
      label: "Battery Capacity",
      value: "Model Specific",
    },
    {
      label: "IP Protection",
      value: "Model Specific",
    },
    {
      label: "Backup Duration",
      value: "Model Specific",
    },
    {
      label: "Application",
      value: "Outdoor Lighting",
    },
  ],

  variants: {
    columns: ["Lighting Type", "Application"],

    rows: [
      ["Integrated Solar Light", "Outdoor Areas"],
      ["Semi-Integrated Solar Light", "Roads & Streets"],
      ["Standalone Solar Light", "Commercial Areas"],
    ],
  },

  warranties: [
    {
      duration: "Model Specific",
      title: "Product Warranty",
      description:
        "Warranty based on the selected lighting model.",
    },
    {
      duration: "Dedicated",
      title: "Customer Support",
      description:
        "Installation and maintenance assistance.",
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