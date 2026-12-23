
import Image from "next/image";

import {
    Sun,
    BatteryCharging,
    Settings,
} from "lucide-react";

import type { SVGProps } from "react";

import SavingsCalculatorForm from "./SavingsCalculatorForm";
import { getImagePath } from "@/utils/getImagePath";

import styles from "./SavingsCalculator.module.css";

function PowerTowerIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            {...props}
        >
            <path d="M13 58L29 5H35L51 58" />
            <path d="M8 24L32 13L56 24H8Z" />
            <path d="M4 40L32 28L60 40H4Z" />
            <path d="M19 40L45 58" />
            <path d="M45 40L19 58" />
            <path d="M24 24L40 40" />
            <path d="M40 24L24 40" />
            <path d="M8 24V30M56 24V30" />
            <path d="M4 40V46M60 40V46" />
        </svg>
    );
}

const features = [
    {
        title: "Solar Solutions",
        icon: Sun,
    },
    {
        title: "Battery Storage",
        icon: BatteryCharging,
    },
    {
        title: "Power Systems",
        icon: PowerTowerIcon,
    },
    {
        title: "Energy Optimization",
        icon: Settings,
    },
];

export default function SavingsCalculatorSection() {
    return (
        <section
            id="savings-calculator"
            className={styles.section}
        >
            <div className={styles.container}>
                <div className={styles.leftContent}>
                    <div className={styles.eyebrow}>
                        <span className={styles.redMark} />

                        Energy Savings Calculator

                        <span className={styles.eyebrowLine} />
                    </div>

                    <h2 className={styles.heading}>
                        See How Much You Can Save on Your{" "}
                        <span>Energy Costs.</span>
                    </h2>

                    <p className={styles.description}>
                        Get estimated cost savings for solar, battery,
                        and power solutions tailored to your needs.
                    </p>

                    <div className={styles.featureGrid}>
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className={styles.featureCard}
                                >
                                    <Icon className={styles.featureIcon} />

                                    <h3>{feature.title}</h3>
                                </div>
                            );
                        })}
                    </div>

                    <div className={styles.productImage}>
                        <Image
                            src={getImagePath("/images/savings-calculator/energy-products.png")}
                            alt="Pronto solar panels, batteries, inverters and power systems"
                            width={1728}
                            height={864}
                            className={styles.productVisual}
                        />
                    </div>
                </div>

                <SavingsCalculatorForm />
            </div>
        </section>
    );
}
