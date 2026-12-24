import type {
  Product,
  ProductCategory,
} from "@/types/product.types";

function createBattery(
  id: number,
  name: string,
  slug: string,
  image: string,
  capacity: string,
  voltage: string,
  warranty: string,
  popular = false
): Product {
  return {
    id,
    name,
    slug,
    image,
    popular,
    specifications: [
      {
        label: "Capacity",
        value: capacity,
        icon: "battery",
      },
      {
        label: "Voltage",
        value: voltage,
        icon: "voltage",
      },
      {
        label: "Warranty",
        value: warranty,
        icon: "warranty",
      },
    ],
  };
}

export const productCategories: ProductCategory[] = [
  {
    slug: "lead-acid-smf",
    serviceSlug: "lithium-batteries",
    title: "Lead Acid – SMF",
    highlight: "Batteries",
    description:
      "Reliable and maintenance-free batteries for everyday power requirements.",
    icon: "battery",
    products: [
      createBattery(
        1,
        "Pronto Lead Acid 7Ah",
        "lead-acid-7ah",
        "/images/batteries/Lead-Acid.webp",
        "7 Ah",
        "12 V",
        "1 Year",
        true
      ),
      createBattery(
        2,
        "Pronto Lead Acid 12Ah",
        "lead-acid-12ah",
        "/images/batteries/Lead-Acid.webp",
        "12 Ah",
        "12 V",
        "1 Year"
      ),
    ],
  },

  {
    slug: "lithium-wall-mount",
    serviceSlug: "lithium-batteries",
    title: "Lithium Wall Mount",
    highlight: "Batteries",
    description:
      "Space-saving, safe and high-performance batteries for modern homes.",
    icon: "battery",
    products: [
      createBattery(
        3,
        "Pronto PowerWall 5 kWh",
        "powerwall-5kwh",
        "/images/batteries/lithium-wall-mount.webp",
        "5 kWh",
        "48 V",
        "5 Years",
        true
      ),
      createBattery(
        4,
        "Pronto PowerWall 7.5 kWh",
        "powerwall-7-5kwh",
        "/images/batteries/lithium-wall-mount.webp",
        "7.5 kWh",
        "48 V",
        "5 Years"
      ),
      createBattery(
        5,
        "Pronto PowerWall 10 kWh",
        "powerwall-10kwh",
        "/images/batteries/lithium-wall-mount.webp",
        "10 kWh",
        "51.2 V",
        "5 Years"
      ),
      createBattery(
        6,
        "Pronto PowerWall 15 kWh",
        "powerwall-15kwh",
        "/images/batteries/lithium-wall-mount.webp",
        "15 kWh",
        "51.2 V",
        "5 Years"
      ),
    ],
  },

  {
    slug: "lithium-rack-mount",
    serviceSlug: "lithium-batteries",
    title: "Lithium Rack Mount",
    highlight: "(ESS)",
    description:
      "Modular and scalable energy storage systems for higher power requirements.",
    icon: "battery",
    products: [
      createBattery(
        7,
        "Pronto Rack Mount 5 kWh",
        "rack-mount-5kwh",
        "/images/batteries/lithium-rack-mount.webp",
        "5 kWh",
        "48 V",
        "5 Years",
        true
      ),
      createBattery(
        8,
        "Pronto Rack Mount 10 kWh",
        "rack-mount-10kwh",
        "/images/batteries/lithium-rack-mount.webp",
        "10 kWh",
        "51.2 V",
        "5 Years"
      ),
    ],
  },

  {
    slug: "lithium-high-voltage",
    serviceSlug: "lithium-batteries",
    title: "Lithium High Voltage",
    highlight: "Batteries",
    description:
      "High-performance energy storage for large and demanding loads.",
    icon: "battery",
    products: [
      createBattery(
        9,
        "Pronto High Voltage 20 kWh",
        "high-voltage-20kwh",
        "/images/batteries/lithium-high-voltage.webp",
        "20 kWh",
        "200 V",
        "5 Years",
        true
      ),
      createBattery(
        10,
        "Pronto High Voltage 50 kWh",
        "high-voltage-50kwh",
        "/images/batteries/lithium-high-voltage.webp",
        "50 kWh",
        "400 V",
        "5 Years"
      ),
    ],
  },

  {
    slug: "lithium-high-capacity",
    serviceSlug: "lithium-batteries",
    title: "Lithium High Capacity",
    highlight: "Custom Solutions",
    description:
      "Customized battery storage systems designed for your specific requirements.",
    icon: "battery",
    products: [
      createBattery(
        11,
        "Pronto Industrial ESS 100 kWh",
        "industrial-ess-100kwh",
        "/images/batteries/lithium-high-capacity.webp",
        "100 kWh",
        "Customized",
        "5 Years",
        true
      ),
      createBattery(
        12,
        "Pronto Industrial ESS 200 kWh",
        "industrial-ess-200kwh",
        "/images/batteries/lithium-high-capacity.webp",
        "200 kWh",
        "Customized",
        "5 Years"
      ),
    ],
  },

  {
    slug: "lithium-battery-e-rickshaw",
    serviceSlug: "lithium-batteries",
    title: "Lithium Battery",
    highlight: "E-Rickshaw",
    description:
      "Efficient and long-lasting lithium batteries for electric vehicles.",
    icon: "battery",
    products: [
      createBattery(
        13,
        "Pronto E-Rickshaw 100Ah",
        "e-rickshaw-100ah",
        "/images/batteries/lithium-battery-e-rickshaw.webp",
        "100 Ah",
        "48 V",
        "3 Years",
        true
      ),
      createBattery(
        14,
        "Pronto E-Rickshaw 120Ah",
        "e-rickshaw-120ah",
        "/images/batteries/lithium-battery-e-rickshaw.webp",
        "120 Ah",
        "48 V",
        "3 Years"
      ),
    ],
  },
];