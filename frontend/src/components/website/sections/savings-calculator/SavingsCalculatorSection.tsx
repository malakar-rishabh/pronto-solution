import Image from "next/image";

import {
  Sun,
  BatteryCharging,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

import { getImagePath } from "@/utils/getImagePath";

import SavingsCalculatorForm from "./SavingsCalculatorForm";

import styles from "./SavingsCalculator.module.css";

const benefits = [
  {
    icon: Sun,
    title: "Solar Solutions",
  },
  {
    icon: BatteryCharging,
    title: "Hybrid Systems",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Savings",
  },
  {
    icon: ShieldCheck,
    title: "30-Year Solar Life",
  },
];

export default function SavingsCalculatorSection() {
  return (
    <section
      id="savings-calculator"
      className={styles.section}
    >
      <div className={styles.container}>

        {/* Left Side Content */}

        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span className={styles.brandMark} />

            SOLAR SAVINGS CALCULATOR

            <span className={styles.eyebrowLine} />
          </div>

          <h2>
            Invest in Solar Today.
            <br />

            <span>Save for Years to Come.</span>
          </h2>

          <p className={styles.description}>
            Take control of your electricity expenses
            with Pronto Solutions. Discover the right
            solar system for your energy needs, estimate
            your investment and explore your long-term
            savings.
          </p>

          {/* Benefit Cards */}

          <div className={styles.benefitsGrid}>
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className={styles.benefitCard}
                >
                  <Icon
                    size={36}
                    strokeWidth={1.8}
                  />

                  <span>{benefit.title}</span>
                </div>
              );
            })}
          </div>

          {/* Product Image */}

          <div className={styles.productImage}>
            <Image
              src={getImagePath(
                "/images/savings-calculator/energy-products.png"
              )}
              alt="Pronto solar panels, batteries, inverters and energy systems"
              width={1728}
              height={864}
              sizes="(max-width: 768px) 100vw, 50vw"
              className={styles.productVisual}
            />
          </div>
        </div>

        {/* Right Side Calculator */}

        <SavingsCalculatorForm />

      </div>
    </section>
  );
}