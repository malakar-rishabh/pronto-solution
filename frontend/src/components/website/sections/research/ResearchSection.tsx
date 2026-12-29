import Image from "next/image";

import {
  Lightbulb,
  Settings,
  ClipboardCheck,
  Leaf,
  UsersRound,
  HardHat,
  Award,
  Layers,
} from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import {
  researchContent,
  researchFeatures,
  expertContent,
  expertStatistics,
} from "@/data/research.data";

import styles from "./ResearchSection.module.css";

const researchIcons = {
  innovation: Lightbulb,
  design: Settings,
  testing: ClipboardCheck,
  sustainability: Leaf,
};

const statisticIcons = {
  users: UsersRound,
  engineer: HardHat,
  experience: Award,
  quality: Layers,
};

export default function ResearchSection() {
  return (
    <section
      id="research-and-development"
      className={styles.section}
      aria-labelledby="research-heading"
    >
      <Container>

        {/* In-House R&D Section */}

        <div className={styles.researchGrid}>

          {/* Laboratory Image */}

          <div className={styles.researchVisual}>
            <div className={styles.researchImageWrapper}>
              <Image
                src={getImagePath(researchContent.image)}
                alt={researchContent.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.researchImage}
              />
            </div>
          </div>

          {/* Research Content */}

          <div className={styles.researchContent}>

            <div className={styles.eyebrow}>
              {researchContent.eyebrow}
              <span />
            </div>

            <h2
              id="research-heading"
              className={styles.heading}
            >
              {researchContent.title}{" "}
              <span>
                {researchContent.highlightedTitle}
              </span>
            </h2>

            <p className={styles.description}>
              {researchContent.description}
            </p>

            {/* Research Capabilities */}

            <div className={styles.featuresGrid}>
              {researchFeatures.map((feature) => {
                const Icon = researchIcons[feature.icon];

                return (
                  <article
                    key={feature.id}
                    className={styles.featureCard}
                  >
                    <div className={styles.featureIcon}>
                      <Icon
                        size={34}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <h3>{feature.title}</h3>
                  </article>
                );
              })}
            </div>

          </div>
        </div>

        {/* Meet Our Experts Section */}

        <div className={styles.expertGrid}>

          {/* Expert Content */}

          <div className={styles.expertContent}>

            <div className={styles.eyebrow}>
              <span />
              {expertContent.eyebrow}
            </div>

            <h2 className={styles.expertHeading}>
              {expertContent.title}{" "}
              <span>
                {expertContent.highlightedTitle}
              </span>
            </h2>

            <p className={styles.description}>
              {expertContent.description}
            </p>

          </div>

          {/* Expert Team Image */}

          <div className={styles.expertImageWrapper}>
            <Image
              src={getImagePath(expertContent.image)}
              alt={expertContent.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className={styles.expertImage}
            />
          </div>

          {/* Expert Statistics */}

          <div className={styles.statisticsGrid}>
            {expertStatistics.map((statistic) => {
              const Icon =
                statisticIcons[statistic.icon];

              return (
                <article
                  key={statistic.id}
                  className={styles.statisticCard}
                >
                  <Icon
                    size={38}
                    strokeWidth={1.7}
                    className={styles.statisticIcon}
                    aria-hidden="true"
                  />

                  <div className={styles.statisticContent}>
                    <strong>{statistic.value}</strong>
                    <span>{statistic.label}</span>
                  </div>
                </article>
              );
            })}
          </div>

        </div>

      </Container>

      {/* Bottom Green Decoration */}

      <div
        className={styles.bottomDecoration}
        aria-hidden="true"
      />

    </section>
  );
}