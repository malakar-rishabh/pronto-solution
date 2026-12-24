import Image from "next/image";

import {
    ShieldCheck,
    Leaf,
    Layers,
    Settings,
} from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import { batteries } from "@/data/batteries.data";

import BatteryCard from "./BatteryCard";

import styles from "./BatterySolutions.module.css";

const features = [
    {
        id: 1,
        icon: ShieldCheck,
        title: "Safe & Reliable",
        description: "Built for long-term use",
    },
    {
        id: 2,
        icon: Leaf,
        title: "Long Life",
        description: "More power for longer",
    },
    {
        id: 3,
        icon: Layers,
        title: "Multiple Options",
        description: "Choose what fits your need",
    },
    {
        id: 4,
        icon: Settings,
        title: "Custom Solutions",
        description: "Designed for your requirement",
    },
];

export default function BatterySolutionsSection() {
    return (
        <section
            id="battery-solutions"
            className={styles.section}
            aria-labelledby="battery-solutions-title"
        >
            {/* Background Pronto Watermark */}

            <div
                className={styles.brandWatermark}
                aria-hidden="true"
            >
                <Image
                    src={getImagePath("/logos/pronto-icon.svg")}
                    alt=""
                    width={450}
                    height={450}
                />
            </div>

            <Container className={styles.container}>

                {/* Section Heading */}

                <div className={styles.sectionHeader}>
                    <div className={styles.eyebrow}>
                        <span
                            className={styles.brandMarks}
                            aria-hidden="true"
                        >
                            <i />
                            <i />
                        </span>

                        <span>Batteries</span>

                        <span className={styles.eyebrowLine} />
                    </div>

                    <h2
                        id="battery-solutions-title"
                        className={styles.heading}
                    >
                        Our Battery{" "}

                        <span className={styles.highlight}>
                            Solutions

                            <svg
                                viewBox="0 0 280 20"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M4 15 Q140 -7 276 13"
                                    fill="none"
                                    stroke="#ed001b"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                    </h2>

                    <p className={styles.description}>
                        Reliable, efficient and long-lasting
                        batteries for your home, business and
                        vehicles.
                    </p>
                </div>

                {/* Battery Product Cards */}

                <div className={styles.batteryGrid}>
                    {batteries.map((battery) => (
                        <BatteryCard
                            key={battery.id}
                            battery={battery}
                        />
                    ))}
                </div>

                {/* Bottom Features */}

                <div className={styles.featuresBar}>
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.id}
                                className={styles.featureItem}
                            >
                                <div className={styles.featureIcon}>
                                    <Icon
                                        size={40}
                                        strokeWidth={1.9}
                                        aria-hidden="true"
                                    />
                                </div>

                                <div className={styles.featureContent}>
                                    <h3>{feature.title}</h3>

                                    <p>{feature.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Container>

            {/* Decorative Bottom Wave */}

            <div
                className={styles.bottomWave}
                aria-hidden="true"
            >
                <svg
                    viewBox="0 0 1440 100"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient
                            id="batteryWaveGradient"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                        >
                            <stop
                                offset="0%"
                                stopColor="#65cf45"
                            />

                            <stop
                                offset="50%"
                                stopColor="#d6f5ce"
                            />

                            <stop
                                offset="100%"
                                stopColor="#b3eda2"
                            />
                        </linearGradient>
                    </defs>

                    <path
                        d="M0,0 C420,145 950,85 1440,20 L1440,100 L0,100 Z"
                        fill="#d8f3d2"
                    />

                    <path
                        d="M0,20 C420,155 950,95 1440,38 L1440,100 L0,100 Z"
                        fill="url(#batteryWaveGradient)"
                    />

                    <path
                        d="M1000,100 Q1250,20 1440,30"
                        fill="none"
                        stroke="#28bc27"
                        strokeWidth="12"
                    />
                </svg>
            </div>
        </section>
    );
}
