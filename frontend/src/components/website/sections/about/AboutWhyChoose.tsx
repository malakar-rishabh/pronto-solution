import {
  Award,
  Settings,
  Leaf,
  UsersRound,
  PanelsTopLeft,
} from "lucide-react";

import Container from "@/components/common/Container";

import { whyChooseFeatures } from "@/data/about.data";

import styles from "./AboutPage.module.css";

const icons = {
  quality: Award,
  settings: Settings,
  leaf: Leaf,
  users: UsersRound,
  solar: PanelsTopLeft,
};

export default function AboutWhyChoose() {
  return (
    <section className={styles.whySection}>
      <Container>
        <h2 className={styles.sectionHeading}>
          Why Choose{" "}
          <span className={styles.highlight}>Pronto?</span>
        </h2>

        <div className={styles.whyGrid}>
          {whyChooseFeatures.map((feature) => {
            const Icon = icons[feature.icon];

            return (
              <article
                key={feature.id}
                className={styles.whyCard}
              >
                <Icon
                  size={46}
                  strokeWidth={1.8}
                  className={styles.whyIcon}
                />

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}