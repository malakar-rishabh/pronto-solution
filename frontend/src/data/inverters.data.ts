export interface InverterSubcategory {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  href: string;
  popular?: boolean;
}

export interface InverterSeries {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  href: string;
  popular?: boolean;
  subcategories: InverterSubcategory[];
}

const BASE_PATH = "/services/solar-inverters";

const DEFAULT_IMAGE =
  "/images/services/solar-inverter.webp";

type SubcategoryInput = {
  slug: string;
  title: string;
  description: string;
  image?: string;
  popular?: boolean;
};

function createSeries(
  id: number,
  slug: string,
  title: string,
  description: string,
  subcategories: SubcategoryInput[],
  popular = false
): InverterSeries {
  return {
    id,
    slug,
    title,
    description,
    image: DEFAULT_IMAGE,
    href: `${BASE_PATH}/${slug}`,
    popular,

    subcategories: subcategories.map((item, index) => ({
      id: index + 1,
      slug: item.slug,
      title: item.title,
      description: item.description,
      image: item.image ?? DEFAULT_IMAGE,
      popular: item.popular ?? false,
      href: `${BASE_PATH}/${slug}/${item.slug}`,
    })),
  };
}

export const inverterSeries: InverterSeries[] = [
  // 1. PRATHVI SERIES

  createSeries(
    1,
    "prathvi-series",
    "Prathvi Series – Non Solar",
    "Reliable non-solar UPS solutions for homes and businesses.",
    [
      {
        slug: "home-ups-prathvi",
        title: "Home UPS – Prathvi Series",
        description:
          "Reliable backup power for everyday home appliances.",
      },
      {
        slug: "static-ups-prathvi",
        title: "Static UPS – Prathvi Series",
        description:
          "Stable and uninterrupted power supply solutions.",
      },
    ],
    true
  ),

  // 2. AGNI SERIES

  createSeries(
    2,
    "agni-series",
    "Agni Series – Off Grid Solar",
    "Independent solar power solutions with battery support.",
    [
      {
        slug: "pwm-pcu-agni",
        title: "PWM PCU – Agni Series",
        description:
          "Reliable PWM-based solar power conditioning units.",
      },
      {
        slug: "mppt-home-pcu-agni",
        title: "MPPT Home PCU – Agni Series",
        description:
          "Efficient solar power management for homes.",
        popular: true,
      },
      {
        slug: "mppt-pcu-hkva-1p-agni",
        title: "MPPT PCU HKVA 1P – Agni Series",
        description:
          "High-capacity single-phase solar power solutions.",
      },
      {
        slug: "mppt-pcu-hkva-3p-agni",
        title: "MPPT PCU HKVA 3P – Agni Series",
        description:
          "High-capacity three-phase solar power solutions.",
      },
    ],
    true
  ),

  // 3. JAL SERIES

  createSeries(
    3,
    "jal-series",
    "Jal Series – Lithium Inbuilt",
    "Integrated power solutions with built-in lithium batteries.",
    [
      {
        slug: "non-solar-jal",
        title: "Non Solar – Jal Series",
        description:
          "Integrated lithium battery backup solutions.",
      },
      {
        slug: "mppt-pcu-jal",
        title: "MPPT PCU – Jal Series",
        description:
          "MPPT solar power systems with lithium storage.",
      },
      {
        slug: "pwm-pcu-jal",
        title: "PWM PCU – Jal Series",
        description:
          "PWM solar solutions with integrated lithium batteries.",
      },
      {
        slug: "lithium-battery-solar-hybrid-pcu",
        title: "Built In Lithium Battery Solar Hybrid PCU",
        description:
          "Integrated hybrid solar and lithium battery solutions.",
      },
    ]
  ),

  // 4. VAYU SERIES

  createSeries(
    4,
    "vayu-series",
    "Vayu Series – On Grid Solar",
    "Grid-connected solar inverter solutions.",
    [
      {
        slug: "3-phase-vayu",
        title: "3 Phase – Vayu Series",
        description:
          "Three-phase grid-connected solar inverters.",
      },
      {
        slug: "1-phase-vayu",
        title: "1 Phase – Vayu Series",
        description:
          "Single-phase grid-connected solar inverters.",
      },
    ]
  ),

  // 5. AMBER SERIES

  createSeries(
    5,
    "amber-series",
    "Amber Series – Hybrid Solar",
    "Flexible solar solutions with grid and battery support.",
    [
      {
        slug: "3-phase-amber",
        title: "3 Phase – Amber Series",
        description:
          "Three-phase hybrid solar inverter solutions.",
      },
      {
        slug: "1-phase-amber",
        title: "1 Phase – Amber Series",
        description:
          "Single-phase hybrid solar inverter solutions.",
      },
    ]
  ),

  // 6. ONLINE UPS

  createSeries(
    6,
    "online-ups",
    "Online UPS",
    "Continuous power solutions for critical equipment.",
    [
      {
        slug: "1p-1p-olu",
        title: "1P – 1P OLU",
        description:
          "Single-phase input and single-phase output UPS.",
      },
      {
        slug: "3p-1p-olu",
        title: "3P – 1P OLU",
        description:
          "Three-phase input and single-phase output UPS.",
      },
      {
        slug: "3p-3p-olu",
        title: "3P – 3P OLU",
        description:
          "Three-phase input and three-phase output UPS.",
      },
    ]
  ),
];

export function getInverterSeries(slug: string) {
  return inverterSeries.find(
    (series) => series.slug === slug
  );
}

export const inverterSubcategories =
  inverterSeries.flatMap(
    (series) => series.subcategories
  );

export function getInverterSubcategory(
  seriesSlug: string,
  subcategorySlug: string
) {
  return getInverterSeries(seriesSlug)
    ?.subcategories.find(
      (item) => item.slug === subcategorySlug
    );
}