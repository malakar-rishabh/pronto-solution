
import Image from "next/image";

import {
  ClipboardCheck,
  ReceiptIndianRupee,
  CalendarCheck,
  Settings,
  HandHeart,
} from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import ProcessCard from "./ProcessCard";

import styles from "./HowItWorks.module.css";

const processSteps = [
  {
    step: "01",
    title: "Get a Consultation",
    description:
      "Tell us your needs and we'll suggest the right solution.",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Get a Custom Plan",
    description:
      "Receive a tailored solution with a clear quotation.",
    icon: ReceiptIndianRupee,
  },
  {
    step: "03",
    title: "Schedule & Setup",
    description:
      "Confirm your plan and we'll arrange quick installation.",
    icon: CalendarCheck,
  },
  {
    step: "04",
    title: "Installation",
    description:
      "Our experts handle the complete setup safely.",
    icon: Settings,
  },
  {
    step: "05",
    title: "Start Saving",
    description:
      "Enjoy reliable, efficient, and sustainable energy.",
    icon: HandHeart,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className={styles.section}
      aria-labelledby="how-it-works-title"
    >
      {/* Background Pronto Logo */}

      <div
        className={styles.brandWatermark}
        aria-hidden="true"
      >
        <Image
          src={getImagePath("/logos/pronto-icon.svg")}
          alt=""
          width={420}
          height={420}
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

            <span>How It Works</span>

            <span className={styles.eyebrowLine} />
          </div>

          <h2
            id="how-it-works-title"
            className={styles.heading}
          >
            A Simple & Clear{" "}

            <span className={styles.highlight}>
              Process.

              <svg
                viewBox="0 0 280 20"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 15 Q140 -7 276 13"
                  fill="none"
                  stroke="#ed001b"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className={styles.description}>
            From consultation to installation,
            we make it easy for you.
          </p>
        </div>

        {/* Process Cards */}

        <div className={styles.processGrid}>
          {processSteps.map((process, index) => (
            <ProcessCard
              key={process.step}
              step={process.step}
              title={process.title}
              description={process.description}
              icon={process.icon}
              isLast={
                index === processSteps.length - 1
              }
            />
          ))}
        </div>
      </Container>

      {/* Decorative Bottom Wave */}

      <div
        className={styles.bottomWave}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="howItWorksWave"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop
                offset="0%"
                stopColor="#65c947"
              />

              <stop
                offset="50%"
                stopColor="#dff4df"
              />

              <stop
                offset="100%"
                stopColor="#e9f8ec"
              />
            </linearGradient>
          </defs>

          <path
            d="M0,0 C420,150 920,110 1440,15 L1440,110 L0,110 Z"
            fill="#d5efd7"
          />

          <path
            d="M0,18 C420,160 920,125 1440,30 L1440,110 L0,110 Z"
            fill="url(#howItWorksWave)"
          />

          <path
            d="M900,110 C1100,75 1270,20 1440,25"
            fill="none"
            stroke="#ed001b"
            strokeWidth="8"
          />
        </svg>
      </div>
    </section>
  );
}
