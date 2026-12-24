import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import type { Battery } from "@/data/batteries.data";
import { getImagePath } from "@/utils/getImagePath";

import styles from "./BatterySolutions.module.css";

interface BatteryCardProps {
  battery: Battery;
}

export default function BatteryCard({
  battery,
}: BatteryCardProps) {
  return (
    <Link
      href={battery.href}
      className={styles.batteryCard}
      aria-label={`Explore ${battery.title}`}
    >
      <h3 className={styles.cardTitle}>
        {battery.title}
      </h3>

      <div className={styles.cardBody}>
        <div className={styles.cardContent}>
          <p className={styles.cardDescription}>
            {battery.description}
          </p>

          <span
            className={styles.arrowButton}
            aria-hidden="true"
          >
            <ArrowRight
              size={19}
              strokeWidth={2.7}
            />
          </span>
        </div>

        <div className={styles.productImage}>
          <Image
            src={getImagePath(battery.image)}
            alt={battery.title}
            width={320}
            height={320}
            sizes="(max-width: 600px) 120px, 180px"
            className={styles.batteryImage}
          />
        </div>
      </div>

      <span
        className={styles.cardCorner}
        aria-hidden="true"
      />
    </Link>
  );
}