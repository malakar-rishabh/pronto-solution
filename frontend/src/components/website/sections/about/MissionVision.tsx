import Image from "next/image";

import { Target, Eye } from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import styles from "./AboutPage.module.css";

export default function MissionVision() {
  return (
    <section className={styles.missionSection}>
      <Container>
        <div className={styles.missionCard}>
          <div
            className={styles.brandWatermark}
            aria-hidden="true"
          >
            <Image
              src={getImagePath("/logos/pronto-icon.svg")}
              alt=""
              width={260}
              height={260}
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>

          <h2 className={styles.sectionHeading}>
            Our Mission &{" "}
            <span className={styles.highlight}>Vision</span>
          </h2>

          <div className={styles.missionGrid}>
            <div className={styles.missionItem}>
              <Target
                size={52}
                strokeWidth={1.8}
                className={styles.missionIcon}
              />

              <div>
                <h3>Our Mission</h3>

                <p>
                  To deliver reliable, efficient and affordable
                  clean energy solutions that empower homes,
                  businesses and industries.
                </p>
              </div>
            </div>

            <div className={styles.missionItem}>
              <Eye
                size={52}
                strokeWidth={1.8}
                className={styles.missionIcon}
              />

              <div>
                <h3>Our Vision</h3>

                <p>
                  To be a trusted leader in the renewable
                  energy and energy storage sector, driving
                  a greener and energy-independent future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}