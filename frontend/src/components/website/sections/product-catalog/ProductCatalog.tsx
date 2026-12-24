"use client";

import { useState, useMemo, useRef, useEffect } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  House,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  BatteryCharging,
  Activity,
  Sun,
  LampFloor,
  Search,
  X,
  PackageSearch,
} from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import type {
  Product,
  ProductCategory,
} from "@/types/product.types";

import ProductCard from "./ProductCard";

import styles from "./ProductCatalog.module.css";

const categoryIcons = {
  battery: BatteryCharging,
  inverter: Activity,
  solar: Sun,
  streetlight: LampFloor,
};

interface ProductCatalogProps {
  category: ProductCategory;
}

export default function ProductCatalog({
  category,
}: ProductCatalogProps) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popularity");

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selectedProduct && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, [selectedProduct]);

  const CategoryIcon = categoryIcons[category.icon];

  const parentLabel =
    category.serviceSlug === "lithium-batteries"
      ? "Batteries"
      : category.serviceSlug
          .split("-")
          .map((word) =>
            word.charAt(0).toUpperCase() + word.slice(1)
          )
          .join(" ");

  const parentHref = `/services/${category.serviceSlug}`;

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const products = category.products.filter((product) =>
      [
        product.name,
        ...product.specifications.map(
          (specification) =>
            `${specification.label} ${specification.value}`
        ),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );

    switch (sort) {
      case "name-asc":
        return products.sort((a, b) =>
          a.name.localeCompare(b.name)
        );

      case "name-desc":
        return products.sort((a, b) =>
          b.name.localeCompare(a.name)
        );

      case "latest":
        return products.sort((a, b) => b.id - a.id);

      default:
        return products.sort(
          (a, b) =>
            Number(Boolean(b.popular)) -
            Number(Boolean(a.popular))
        );
    }
  }, [category.products, search, sort]);

  return (
    <section className={styles.section}>
      {/* Background Pronto Logo */}

      <div
        className={styles.watermark}
        aria-hidden="true"
      >
        <Image
          src={getImagePath("/logos/pronto-icon.svg")}
          alt=""
          width={450}
          height={450}
        />
      </div>

      <Container className={styles.container}>
        {/* Breadcrumb */}

        <nav
          className={styles.breadcrumb}
          aria-label="Breadcrumb"
        >
          <Link href="/">
            <House size={16} />
            Home
          </Link>

          <ChevronRight size={15} />

          <Link href="/#solutions">Products</Link>

          <ChevronRight size={15} />

          <Link href={parentHref}>
            {parentLabel}
          </Link>

          <ChevronRight size={15} />

          <span aria-current="page">
            {category.title}
          </span>
        </nav>

        {/* Back Button */}

        {/* <Link
          href={parentHref}
          className={styles.backButton}
        >
          <ArrowLeft size={18} />
          Back to {parentLabel}
        </Link> */}

        {/* Category Heading */}

        <div className={styles.categoryHeader}>
          <div className={styles.categoryIcon}>
            <CategoryIcon
              size={52}
              strokeWidth={1.5}
            />
          </div>

          <div className={styles.headerDivider} />

          <div className={styles.headingContent}>
            <h1 className={styles.heading}>
              {category.title}{" "}

              <span className={styles.highlight}>
                {category.highlight}

                <svg
                  viewBox="0 0 280 20"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 15 Q140 -7 276 13"
                    fill="none"
                    stroke="#148a25"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className={styles.description}>
              {category.description}
            </p>
          </div>
        </div>

        {/* Search and Sort */}

        <div className={styles.toolbar}>
          <p
            className={styles.productCount}
            aria-live="polite"
          >
            Showing {filteredProducts.length} Products
          </p>

          <div className={styles.filters}>
            <div className={styles.searchBox}>
              <Search size={22} />

              <input
                type="search"
                aria-label="Search products"
                placeholder={`Search in ${category.title}...`}
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />
            </div>

            <div className={styles.sortBox}>
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value)
                }
              >
                <option value="popularity">
                  Sort by: Popularity
                </option>

                <option value="name-asc">
                  Name: A to Z
                </option>

                <option value="name-desc">
                  Name: Z to A
                </option>

                <option value="latest">
                  Latest Products
                </option>
              </select>

              <ChevronDown size={18} />
            </div>
          </div>
        </div>

        {/* Product Grid */}

        {filteredProducts.length > 0 ? (
          <div className={styles.productGrid}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <PackageSearch size={50} />

            <h3>No products found</h3>

            <p>Try searching with another keyword.</p>

            <button onClick={() => setSearch("")}>
              Clear Search
            </button>
          </div>
        )}
      </Container>

      {/* Product Details Popup */}

      <dialog
        ref={dialogRef}
        className={styles.detailsDialog}
        aria-labelledby="product-details-title"
        onClose={() => setSelectedProduct(null)}
      >
        {selectedProduct && (
          <div className={styles.modal}>
            <button
              type="button"
              className={styles.closeButton}
              aria-label="Close product details"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={24} />
            </button>

            <div className={styles.modalImage}>
              <Image
                src={getImagePath(selectedProduct.image)}
                alt={selectedProduct.name}
                fill
                sizes="(max-width: 600px) 90vw, 500px"
                className={styles.image}
              />
            </div>

            <h2 id="product-details-title">
              {selectedProduct.name}
            </h2>

            <div className={styles.detailsTable}>
              {selectedProduct.specifications.map(
                (specification) => (
                  <div key={specification.label}>
                    <span>{specification.label}</span>
                    <strong>{specification.value}</strong>
                  </div>
                )
              )}
            </div>

            <Link
              href="/contact"
              className={styles.quoteButton}
              onClick={() => dialogRef.current?.close()}
            >
              Get a Quote
            </Link>
          </div>
        )}
      </dialog>

      {/* Bottom Decorative Wave */}

      <div
        className={styles.bottomWave}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="catalogWave">
              <stop offset="0%" stopColor="#65cf45" />
              <stop offset="50%" stopColor="#d6f5ce" />
              <stop offset="100%" stopColor="#65cf45" />
            </linearGradient>
          </defs>

          <path
            d="M0 0 C400 150 950 20 1440 45 L1440 90 L0 90 Z"
            fill="#d8f3d2"
          />

          <path
            d="M0 12 C400 160 950 35 1440 55 L1440 90 L0 90 Z"
            fill="url(#catalogWave)"
          />
        </svg>
      </div>
    </section>
  );
}