import Image from "next/image";

import {
  Zap,
  ShieldCheck,
  Layers,
  Leaf,
} from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import { aboutFeatures } from "@/data/about.data";

import styles from "./AboutPage.module.css";

const icons = {
  energy: Zap,
  shield: ShieldCheck,
  layers: Layers,
  leaf: Leaf,
};

export default function WhoWeAre() {
  return (
    <section
      id="who-we-are"
      className={styles.whoSection}
    >
      <Container className={styles.whoGrid}>
        <div className={styles.whoImageWrapper}>
          <Image
            src={getImagePath("/images/about/who-we-are.webp")}
            alt="Pronto batteries, inverters and solar energy solutions"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={styles.whoImage}
          />
        </div>

        <div className={styles.whoContent}>
          <h2 className={styles.sectionHeading}>
            Who We{" "}
            <span className={styles.highlight}>Are</span>
          </h2>

          <p className={styles.sectionDescription}>
            Pronto Solutions (Pronto) is focused on developing
            advanced and reliable energy solutions for a cleaner
            and more sustainable tomorrow.
          </p>

          <p className={styles.sectionDescription}>
            We provide high-quality batteries, inverters,
            power backup systems, solar pumps, street lights
            and customized solar systems that ensure
            uninterrupted and efficient power.
          </p>

          <div className={styles.aboutFeatures}>
            {aboutFeatures.map((feature) => {
              const Icon = icons[feature.icon];

              return (
                <div
                  key={feature.id}
                  className={styles.aboutFeatureCard}
                >
                  <Icon size={36} strokeWidth={1.9} />

                  <h3>{feature.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}