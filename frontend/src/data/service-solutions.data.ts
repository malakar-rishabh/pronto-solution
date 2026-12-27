import { batteries } from "@/data/batteries.data";

import {
    inverterSeries,
    getInverterSeries,
} from "@/data/inverters.data";


export interface SolutionCategory {
    id: number;
    title: string;
    description: string;
    image: string;
    href: string;
    popular?: boolean;
}

export interface ServiceFeature {
    id: number;
    icon: "shield" | "leaf" | "layers" | "settings";
    title: string;
    description: string;
}

export interface ServiceSolution {
    slug: string;
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    categories: SolutionCategory[];
    features: ServiceFeature[];
}

const commonFeatures: ServiceFeature[] = [
    {
        id: 1,
        icon: "shield",
        title: "Safe & Reliable",
        description: "Built for long-term use",
    },
    {
        id: 2,
        icon: "leaf",
        title: "Energy Efficient",
        description: "Designed for better efficiency",
    },
    {
        id: 3,
        icon: "layers",
        title: "Multiple Options",
        description: "Choose what fits your need",
    },
    {
        id: 4,
        icon: "settings",
        title: "Custom Solutions",
        description: "Designed for your requirement",
    },
];

export const serviceSolutions: ServiceSolution[] = [
    // BATTERIES
    {
        slug: "lithium-batteries",
        eyebrow: "Batteries",
        title: "Our Battery",
        highlight: "Solutions",
        description:
            "Reliable, efficient and long-lasting batteries for your home, business and vehicles.",
        categories: batteries,
        features: commonFeatures.map((feature) =>
            feature.id === 2
                ? {
                    ...feature,
                    title: "Long Life",
                    description: "More power for longer",
                }
                : feature
        ),
    },

    // INVERTERS
    // INVERTERS
    {
        slug: "solar-inverters",
        eyebrow: "Inverters",
        title: "Our Inverter",
        highlight: "Solutions",
        description:
            "Efficient and intelligent inverter solutions for homes, businesses and industries.",

        categories: inverterSeries,

        features: commonFeatures,
    },

    // SOLAR POWER PLANTS
    {
        slug: "solar-power-plants",
        eyebrow: "Power Plants",
        title: "Our Solar Power Plant",
        highlight: "Solutions",
        description:
            "End-to-end solar power plant solutions for clean and reliable energy.",
        categories: [
            {
                id: 1,
                title: "On-Grid Solar Power Plants",
                description:
                    "Grid-connected solar energy solutions.",
                image: "/images/services/solar-power-plant.webp",
                href: "/contact",
            },
            {
                id: 2,
                title: "Off-Grid Solar Power Plants",
                description:
                    "Independent solar power generation systems.",
                image: "/images/services/solar-power-plant.webp",
                href: "/contact",
            },
            {
                id: 3,
                title: "Hybrid Solar Power Plants",
                description:
                    "Solar power systems with energy storage.",
                image: "/images/services/solar-power-plant.webp",
                href: "/contact",
            },
        ],
        features: commonFeatures,
    },

    // STREET LIGHTS
    {
        slug: "solar-street-lights",
        eyebrow: "Street Lights",
        title: "Our Street Light",
        highlight: "Solutions",
        description:
            "Energy-efficient solar lighting solutions for streets and public spaces.",
        categories: [
            {
                id: 1,
                title: "Integrated Solar Street Lights",
                description:
                    "Compact and efficient solar lighting systems.",
                image: "/images/services/solar-street-light.webp",
                href: "/contact",
            },
            {
                id: 2,
                title: "Semi-Integrated Street Lights",
                description:
                    "Flexible solar lighting for outdoor applications.",
                image: "/images/services/solar-street-light.webp",
                href: "/contact",
            },
        ],
        features: commonFeatures,
    },

    // SOLAR PUMPS
    {
        slug: "solar-pumps",
        eyebrow: "Solar Pumps",
        title: "Our Solar Pump",
        highlight: "Solutions",
        description:
            "Reliable solar-powered water pumping solutions for agriculture and everyday needs.",
        categories: [
            {
                id: 1,
                title: "Surface Solar Pumps",
                description:
                    "Solar-powered surface water pumping systems.",
                image: "/images/services/residential-solar.webp",
                href: "/contact",
            },
            {
                id: 2,
                title: "Submersible Solar Pumps",
                description:
                    "Efficient water pumping for wells and borewells.",
                image: "/images/services/residential-solar.webp",
                href: "/contact",
            },
        ],
        features: commonFeatures,
    },

    // COMMERCIAL & INDUSTRIAL SOLAR
    {
        slug: "commercial-solar",
        eyebrow: "Commercial & Industrial Solar",
        title: "Our Commercial & Industrial Solar",
        highlight: "Solutions",
        description:
            "Scalable and reliable solar energy solutions for businesses and industries.",
        categories: [
            {
                id: 1,
                title: "Commercial Rooftop Solar",
                description:
                    "Reduce electricity costs for commercial buildings.",
                image: "/images/services/commercial-solar.webp",
                href: "/contact",
            },
            {
                id: 2,
                title: "Industrial Solar Systems",
                description:
                    "Large-scale solar solutions for industrial facilities.",
                image: "/images/services/commercial-solar.webp",
                href: "/contact",
            },
        ],
        features: commonFeatures,
    },
];

export function getServiceSolution(slug: string) {
    return serviceSolutions.find(
        (service) => service.slug === slug
    );
}

export function getInverterSeriesSolution(
    slug: string
): ServiceSolution | undefined {
    const series = getInverterSeries(slug);

    if (!series) {
        return undefined;
    }

    return {
        slug: series.slug,
        eyebrow: "Inverters",
        title: series.title,
        highlight: "Solutions",
        description: series.description,

        categories: series.subcategories,

        features: commonFeatures,
    };
}