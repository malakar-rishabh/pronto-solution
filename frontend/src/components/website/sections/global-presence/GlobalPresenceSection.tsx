import Image from "next/image";

import {
  Globe,
  MapPin,
  UsersRound,
  Award,
  Building2,
  ClipboardCheck,
  Headset,
  Warehouse,
} from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import {
  globalStatistics,
  indiaPresence,
  globalCountries,
} from "@/data/global-presence.data";

import styles from "./GlobalPresence.module.css";

const statisticsIcons = {
  globe: Globe,
  location: MapPin,
  users: UsersRound,
  award: Award,
};

const presenceIcons = {
  building: Building2,
  clipboard: ClipboardCheck,
  headset: Headset,
  warehouse: Warehouse,
};

export default function GlobalPresenceSection() {
  return (
    <section
      id="global-presence"
      className={styles.section}
    >
      {/* Top Background Decoration */}

      <div
        className={styles.topDecoration}
        aria-hidden="true"
      />

      <Container className={styles.container}>

        {/* Section Heading */}

        <div className={styles.sectionHeading}>
          <span className={styles.headingLine} />

          <h2>
            Our Global <span>Presence</span>
          </h2>

          <p>
            A growing footprint across the globe and a
            strong network throughout India, delivering
            reliable and sustainable energy solutions.
          </p>
        </div>

        {/* Main Global Presence Content */}

        <div className={styles.mainGrid}>

          {/* Global Network */}

          <div className={styles.globalSide}>

            <div className={styles.globeVisual}>
              <Image
                src={getImagePath(
                  "/images/global-presence/global-network.png"
                )}
                alt="Pronto Solutions global energy network"
                fill
                sizes="(max-width: 768px) 80vw, 400px"
                className={styles.globeImage}
              />
            </div>

            {/* Global Statistics */}

            <div className={styles.statisticsGrid}>
              {globalStatistics.map((statistic) => {
                const Icon =
                  statisticsIcons[statistic.icon];

                return (
                  <article
                    key={statistic.id}
                    className={styles.statisticCard}
                  >
                    <div className={styles.statisticIcon}>
                      <Icon
                        size={42}
                        strokeWidth={1.7}
                      />
                    </div>

                    <div className={styles.statisticContent}>
                      <strong>{statistic.value}</strong>

                      <span>{statistic.label}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Pan India Presence */}

          <div className={styles.indiaSide}>

            <div className={styles.indiaContent}>

              <div className={styles.indiaHeading}>
                <MapPin
                  size={36}
                  strokeWidth={2.5}
                />

                <h3>
                  Our Pan-India <span>Presence</span>
                </h3>
              </div>

              <p className={styles.indiaDescription}>
                Multiple offices and service locations
                across India for faster support and
                delivery.
              </p>

              {/* India Network Cards */}

              <div className={styles.presenceGrid}>
                {indiaPresence.map((presence) => {
                  const Icon =
                    presenceIcons[presence.icon];

                  return (
                    <article
                      key={presence.id}
                      className={styles.presenceCard}
                    >
                      <Icon
                        size={42}
                        strokeWidth={1.8}
                      />

                      <h4>{presence.title}</h4>

                      <p>{presence.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* India Map */}

            <div className={styles.indiaVisual}>
              <Image
                src={getImagePath(
                  "/images/global-presence/india-network.png"
                )}
                alt="Pronto Solutions Pan-India network illustration"
                fill
                sizes="(max-width: 768px) 80vw, 350px"
                className={styles.indiaImage}
              />
            </div>
          </div>
        </div>

        {/* Global Footprint */}

        <div className={styles.footprint}>
          {/* <div className={styles.footprintTitle}>
            Our Global Footprint
          </div> */}

          <div className={styles.countriesWrapper}>
            <div className={styles.countriesTrack}>

              {[0, 1].map((group) => (
                <div
                  key={group}
                  className={styles.countriesGroup}
                  aria-hidden={group === 1 ? true : undefined}
                >
                  {globalCountries.map((country) => (
                    <div
                      key={country.id}
                      className={styles.country}
                    >
                      <Image
                        src={getImagePath(country.flag)}
                        alt={`${country.name} flag`}
                        width={44}
                        height={30}
                        className={styles.countryFlag}
                      />

                      <span>{country.name}</span>
                    </div>
                  ))}
                </div>
              ))}

            </div>
          </div>
        </div>

      </Container>

      {/* Bottom Green Wave */}

      {/* <div
        className={styles.bottomWave}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="globalPresenceWave">
              <stop offset="0%" stopColor="#42b638" />
              <stop offset="50%" stopColor="#e1f5d9" />
              <stop offset="100%" stopColor="#65cd50" />
            </linearGradient>
          </defs>

          <path
            d="M0 15 C300 20 420 100 750 65 C1050 35 1250 0 1440 35 L1440 100 L0 100 Z"
            fill="url(#globalPresenceWave)"
          />

          <path
            d="M0 48 C250 35 500 130 800 90 C1100 55 1250 80 1440 40 L1440 100 L0 100 Z"
            fill="#087c18"
          />
        </svg>
      </div> */}
    </section>
  );
}