import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Star,
} from "lucide-react";

import type {
  SolutionCategory,
} from "@/data/service-solutions.data";

import { getImagePath } from "@/utils/getImagePath";

import styles from "./ServiceSolutions.module.css";

interface SolutionCategoryCardProps {
  category: SolutionCategory;
}

export default function SolutionCategoryCard({
  category,
}: SolutionCategoryCardProps) {
  return (
    <Link
      href={category.href}
      className={styles.batteryCard}
      aria-label={`Explore ${category.title}${
        category.popular ? ", Popular" : ""
      }`}
    >
      {/* Popular Badge */}

      {category.popular && (
        <span className={styles.popularBadge}>
          <Star
            size={12}
            fill="currentColor"
            aria-hidden="true"
          />

          Popular
        </span>
      )}

      {/* Category Title */}

      <h3 className={styles.cardTitle}>
        {category.title}
      </h3>

      {/* Category Body */}

      <div className={styles.cardBody}>
        <div className={styles.cardContent}>
          <p className={styles.cardDescription}>
            {category.description}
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
            src={getImagePath(category.image)}
            alt={category.title}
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