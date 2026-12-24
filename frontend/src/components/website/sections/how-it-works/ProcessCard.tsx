
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";

import styles from "./HowItWorks.module.css";

interface ProcessCardProps {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
  isLast?: boolean;
}

export default function ProcessCard({
  step,
  title,
  description,
  icon: Icon,
  isLast = false,
}: ProcessCardProps) {
  return (
    <div className={styles.processItem}>
      <article className={styles.processCard}>
        {/* Step Number */}

        <span className={styles.stepNumber}>
          {step}
        </span>

        {/* Process Icon */}

        <div className={styles.iconWrapper}>
          <Icon
            size={65}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>

        {/* Process Information */}

        <h3 className={styles.cardTitle}>
          {title}
        </h3>

        <p className={styles.cardDescription}>
          {description}
        </p>

        {/* Green Corner Branding */}

        <span
          className={styles.cardCorner}
          aria-hidden="true"
        />
      </article>

      {/* Connecting Arrow */}

      {!isLast && (
        <div
          className={styles.connector}
          aria-hidden="true"
        >
          <div className={styles.connectorInner}>
            <ChevronRight
              size={23}
              strokeWidth={3}
            />
          </div>
        </div>
      )}
    </div>
  );
}
