export interface InverterSeries {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  href: string;
  popular?: boolean;
}

const BASE_PATH = "/services/solar-inverters";

const DEFAULT_IMAGE =
  "/images/services/solar-inverter.webp";

function createSeries(
  id: number,
  slug: string,
  title: string,
  description: string,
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
  };
}

export const inverterSeries: InverterSeries[] = [
  // 1. PRATHVI SERIES
  createSeries(
    1,
    "prathvi-series",
    "Prathvi Series – Non Solar",
    "Reliable non-solar UPS solutions for homes and businesses."
  ),

  // 2. AGNI SERIES
  createSeries(
    2,
    "agni-series",
    "Agni Series – Off Grid Solar",
    "Independent solar power solutions with battery support.",
    true
  ),

  // 3. JAL SERIES
  createSeries(
    3,
    "jal-series",
    "Jal Series – Lithium Inbuilt",
    "Integrated power solutions with built-in lithium batteries."
  ),

  // 4. VAYU SERIES
  createSeries(
    4,
    "vayu-series",
    "Vayu Series – On Grid Solar",
    "Grid-connected solar inverter solutions."
  ),

  // 5. AMBER SERIES
  createSeries(
    5,
    "amber-series",
    "Amber Series – Hybrid Solar",
    "Flexible solar solutions with grid and battery support."
  ),

  // 6. ONLINE UPS
  createSeries(
    6,
    "online-ups",
    "Online UPS",
    "Continuous power solutions for critical equipment."
  ),
];

export function getInverterSeries(slug: string) {
  return inverterSeries.find(
    (series) => series.slug === slug
  );
}