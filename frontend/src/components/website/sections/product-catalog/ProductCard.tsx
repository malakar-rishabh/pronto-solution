import Image from "next/image";
import Link from "next/link";

import {
  BatteryCharging,
  Zap,
  ShieldCheck,
  Star,
} from "lucide-react";

import { getImagePath } from "@/utils/getImagePath";
import type { Product } from "@/types/product.types";

import styles from "./ProductCatalog.module.css";

const specificationIcons = {
  battery: BatteryCharging,
  voltage: Zap,
  warranty: ShieldCheck,
  power: Zap,
};

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({
  product,
  onViewDetails,
}: ProductCardProps) {
  return (
    <article className={styles.productCard}>
      {product.popular && (
        <div className={styles.popularBadge}>
          <Star size={14} fill="currentColor" />
          Popular
        </div>
      )}

      <div className={styles.productImage}>
        <Image
          src={getImagePath(product.image)}
          alt={product.name}
          fill
          sizes="(max-width: 600px) 90vw, (max-width: 1024px) 45vw, 25vw"
          className={styles.image}
        />
      </div>

      <div className={styles.productContent}>
        <h2 className={styles.productName}>
          {product.name}
        </h2>

        <div className={styles.specifications}>
          {product.specifications.map((specification) => {
            const Icon =
              specificationIcons[specification.icon];

            return (
              <div
                key={specification.label}
                className={styles.specification}
              >
                <Icon size={20} strokeWidth={2} />

                <span>
                  {specification.value}{" "}
                  {specification.label === "Voltage"
                    ? ""
                    : specification.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className={styles.cardActions}>
          <button
            type="button"
            className={styles.detailsButton}
            onClick={() => onViewDetails(product)}
          >
            View Details
          </button>

          <Link
            href="/contact"
            className={styles.quoteButton}
          >
            Get Quote
          </Link>
        </div>
      </div>
    </article>
  );
}