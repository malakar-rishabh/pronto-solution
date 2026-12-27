import Image from "next/image";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import styles from "./AboutPage.module.css";

export default function AboutBanner() {
  return (
    <section className={styles.banner}>
      <Image
        src={getImagePath("/images/about/about-banner.webp")}
        alt="Clean energy solutions in a green environment"
        fill
        sizes="100vw"
        className={styles.bannerImage}
      />

      <div className={styles.bannerOverlay} />

      <Container className={styles.bannerContainer}>
        <h2>
          Let’s Build a
          <br />
          Cleaner, Brighter
          <br />
          Tomorrow Together.
        </h2>

        <span className={styles.bannerUnderline} />
      </Container>

      <div
        className={styles.bannerWave}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
        >
          <path
            d="M0,20 C400,110 1000,-20 1440,40 L1440,70 L0,70 Z"
            fill="#ffffff"
          />

          <path
            d="M0,40 C400,115 1000,0 1440,55 L1440,70 L0,70 Z"
            fill="#a8dfa0"
          />
        </svg>
      </div>
    </section>
  );
}