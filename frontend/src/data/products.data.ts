import type {
  Product,
  ProductCategory,
} from "@/types/product.types";

// import {
//   inverterSubcategories,
// } from "@/data/inverters.data";

import {
  inverterSeries,
} from "@/data/inverters.data";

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

function createInverter(
  id: number,
  name: string,
  slug: string,
  image: string,
  specifications: Product["specifications"] = [],
  popular = false
): Product {
  return {
    id,
    name,
    slug,
    image,
    popular,
    specifications,
  };
}

// ==========================================
// INVERTER PRODUCTS
// ==========================================

const inverterProducts: Record<string, Product[]> = {
  // ==========================================
  // 1. PRATHVI SERIES - NON SOLAR
  // ==========================================

  "prathvi-series": [
    createInverter(
      101,
      "Home UPS – Prathvi Series",
      "home-ups-prathvi",
      "/images/inverters/prathvi-series/home-ups.webp"
    ),

    createInverter(
      102,
      "Static UPS – Prathvi Series",
      "static-ups-prathvi",
      "/images/inverters/prathvi-series/static-ups.webp"
    ),
  ],

  // ==========================================
  // 2. AGNI SERIES - OFF GRID SOLAR
  // ==========================================

  "agni-series": [
    createInverter(
      201,
      "PWM PCU – Agni Series",
      "pwm-pcu-agni",
      "/images/inverters/agni-series/pwm-pcu.webp"
    ),

    createInverter(
      202,
      "MPPT Home PCU – Agni Series",
      "mppt-home-pcu-agni",
      "/images/inverters/agni-series/mppt-home-pcu.webp",
      [],
      true
    ),

    createInverter(
      203,
      "MPPT PCU HKVA 1P – Agni Series",
      "mppt-pcu-hkva-1p-agni",
      "/images/inverters/agni-series/mppt-pcu-hkva-1p.webp"
    ),

    createInverter(
      204,
      "MPPT PCU HKVA 3P – Agni Series",
      "mppt-pcu-hkva-3p-agni",
      "/images/inverters/agni-series/mppt-pcu-hkva-3p.webp"
    ),
  ],

  // ==========================================
  // 3. JAL SERIES - LITHIUM INBUILT
  // ==========================================

  "jal-series": [
    createInverter(
      301,
      "Non Solar – Jal Series",
      "non-solar-jal",
      "/images/inverters/jal-series/non-solar.webp"
    ),

    createInverter(
      302,
      "MPPT PCU – Jal Series",
      "mppt-pcu-jal",
      "/images/inverters/jal-series/mppt-pcu.webp"
    ),

    createInverter(
      303,
      "PWM PCU – Jal Series",
      "pwm-pcu-jal",
      "/images/inverters/jal-series/pwm-pcu.webp"
    ),

    createInverter(
      304,
      "Built In Lithium Battery Solar Hybrid PCU",
      "lithium-battery-solar-hybrid-pcu",
      "/images/inverters/jal-series/lithium-hybrid-pcu.webp"
    ),
  ],

  // ==========================================
  // 4. VAYU SERIES - ON GRID SOLAR
  // ==========================================

  "vayu-series": [
    createInverter(
      401,
      "3 Phase – Vayu Series",
      "3-phase-vayu",
      "/images/inverters/vayu-series/3-phase.webp"
    ),

    createInverter(
      402,
      "1 Phase – Vayu Series",
      "1-phase-vayu",
      "/images/inverters/vayu-series/1-phase.webp"
    ),
  ],

  // ==========================================
  // 5. AMBER SERIES - HYBRID SOLAR
  // ==========================================

  "amber-series": [
    createInverter(
      501,
      "3 Phase – Amber Series",
      "3-phase-amber",
      "/images/inverters/amber-series/3-phase.webp"
    ),

    createInverter(
      502,
      "1 Phase – Amber Series",
      "1-phase-amber",
      "/images/inverters/amber-series/1-phase.webp"
    ),
  ],

  // ==========================================
  // 6. ONLINE UPS
  // ==========================================

  "online-ups": [
    createInverter(
      601,
      "1P – 1P OLU",
      "1p-1p-olu",
      "/images/inverters/online-ups/1p-1p-olu.webp"
    ),

    createInverter(
      602,
      "3P – 1P OLU",
      "3p-1p-olu",
      "/images/inverters/online-ups/3p-1p-olu.webp"
    ),

    createInverter(
      603,
      "3P – 3P OLU",
      "3p-3p-olu",
      "/images/inverters/online-ups/3p-3p-olu.webp"
    ),
  ],
};

// ==========================================
// DYNAMIC INVERTER PRODUCT CATEGORIES
// ==========================================

const inverterProductCategories: ProductCategory[] =
  inverterSeries.map((series) => ({
    slug: series.slug,
    serviceSlug: "solar-inverters",
    title: series.title,
    highlight: "Products",
    description: series.description,
    icon: "battery",
    products: inverterProducts[series.slug] ?? [],
  }));

// Preserve existing subcategory routes for other series

// const remainingInverterCategories: ProductCategory[] =
//   inverterSeries
//     .filter((series) => series.slug !== "prathvi-series")
//     .flatMap((series) =>
//       series.subcategories.map((category) => ({
//         slug: category.slug,
//         serviceSlug: "solar-inverters",
//         title: category.title,
//         highlight: "Products",
//         description: category.description,
//         icon: "battery" as const,
//         products: [],
//       }))
//     );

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
        "SMF/VRLA Battery",
        "smf-vrla-battery",
        "/images/batteries/lead-acid/smf-vrla.webp",
        "Contact for capacity",
        "Contact for voltage",
        "Contact for warranty"
      ),
      createBattery(
        2,
        "12V/7Ah SMF",
        "12v-7ah-smf",
        "/images/batteries/lead-acid/12v-7ah-smf.webp",
        "7 Ah",
        "12 V",
        "1 Year",
        true
      ),
      createBattery(
        3,
        "12V/9Ah SMF",
        "12v-9ah-smf",
        "/images/batteries/lead-acid/12v-9ah-smf.webp",
        "9 Ah",
        "12 V",
        "Contact for warranty"
      ),
      createBattery(
        4,
        "12V/20Ah SMF",
        "12v-20ah-smf",
        "/images/batteries/lead-acid/12v-20ah-smf.webp",
        "20 Ah",
        "12 V",
        "Contact for warranty"
      ),
      createBattery(
        5,
        "12V/26Ah SMF",
        "12v-26ah-smf",
        "/images/batteries/lead-acid/12v-26ah-smf.webp",
        "26 Ah",
        "12 V",
        "Contact for warranty"
      ),
      createBattery(
        6,
        "12V/40Ah SMF",
        "12v-40ah-smf",
        "/images/batteries/lead-acid/12v-40ah-smf.webp",
        "40 Ah",
        "12 V",
        "Contact for warranty"
      ),
      createBattery(
        7,
        "12V/100Ah SMF",
        "12v-100ah-smf",
        "/images/batteries/lead-acid/12v-100ah-smf.webp",
        "100 Ah",
        "12 V",
        "Contact for warranty"
      ),
      createBattery(
        8,
        "12V/200Ah SMF",
        "12v-200ah-smf",
        "/images/batteries/lead-acid/12v-200ah-smf.webp",
        "200 Ah",
        "12 V",
        "Contact for warranty"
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
  ...inverterProductCategories, 
];


