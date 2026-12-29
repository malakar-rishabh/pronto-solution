import type {
  ProductQuality,
} from "@/types/product-quality.types";

export const solarPanelQuality: ProductQuality = {
  title: "Pronto Solar Panels",

  features: [
    {
      title: "High Efficiency",
      description:
        "Generate more power even in low sunlight.",
      icon: "efficiency",
    },
    {
      title: "Long Life",
      description:
        "Designed for reliable long-term performance.",
      icon: "shield",
    },
    {
      title: "All-Weather Performance",
      description:
        "Built for heat, rain and challenging conditions.",
      icon: "weather",
    },
    {
      title: "Low Maintenance",
      description:
        "Hassle-free and cost-effective operation.",
      icon: "maintenance",
    },
    {
      title: "Smart Energy Management",
      description:
        "Optimize solar energy generation with compatible energy management systems.",
      icon: "energy",
    },
    {
      title: "Remote Monitoring System (RMS)",
      description:
        "Monitor solar generation, energy usage and system performance remotely through compatible monitoring systems.",
      icon: "monitoring",
    },
  ],

  // Sample specifications — verify before publishing.
  specifications: [
    {
      label: "Cell Type",
      value: "Monocrystalline (PERC)",
    },
    {
      label: "Efficiency",
      value: "Up to 22.8%",
    },
    {
      label: "Power Output",
      value: "400W – 615W",
    },
    {
      label: "Operating Voltage",
      value: "41V – 51V",
    },
    {
      label: "Max System Voltage",
      value: "1500V DC",
    },
    {
      label: "Temperature Range",
      value: "-40°C to +85°C",
    },
    {
      label: "Frame",
      value: "Anodized Aluminium",
    },
    {
      label: "Glass",
      value: "Anti-reflective, Toughened",
    },
  ],

  variants: {
    columns: [
      "Model",
      "Power Output",
      "Efficiency",
      "Application",
    ],

    rows: [
      ["PS-400M", "400 W", "21.2%", "Residential"],
      ["PS-500M", "500 W", "21.8%", "Commercial"],
      ["PS-550M", "550 W", "22.3%", "Industrial"],
      ["PS-615M", "615 W", "22.8%", "Large Projects"],
    ],
  },

  warranties: [
    {
      duration: "25 Years",
      title: "Performance Warranty",
      description: "As per product warranty terms",
    },
    {
      duration: "12 Years",
      title: "Product Warranty",
      description: "Manufacturing defects",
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