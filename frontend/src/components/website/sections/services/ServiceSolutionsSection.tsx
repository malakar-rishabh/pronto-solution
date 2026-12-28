"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import {
  ShieldCheck,
  Leaf,
  Layers,
  Settings,
  Search,
  ChevronDown,
  X,
} from "lucide-react";

import Container from "@/components/common/Container";
import { getImagePath } from "@/utils/getImagePath";

import ProductQualitySection from
  "@/components/website/sections/product-quality/ProductQualitySection";

import { productQualityMap } from "@/data/product-quality";

import type {
  ServiceSolution,
} from "@/data/service-solutions.data";

import SolutionCategoryCard from "./SolutionCategoryCard";

import styles from "./ServiceSolutions.module.css";

const featureIcons = {
  shield: ShieldCheck,
  leaf: Leaf,
  layers: Layers,
  settings: Settings,
};

interface ServiceSolutionsSectionProps {
  service: ServiceSolution;
}

type SortOption = "default" | "popular" | "az" | "za";
type FilterOption = "all" | "popular";

export default function ServiceSolutionsSection({
  service,
}: ServiceSolutionsSectionProps) {
  return (
    <ServiceSolutionsContent
      key={service.slug}
      service={service}
    />
  );
}

function ServiceSolutionsContent({
  service,
}: ServiceSolutionsSectionProps) {
  const sectionId = `${service.slug}-solutions`;
  const headingId = `${sectionId}-title`;
  const gradientId = `${sectionId}-wave-gradient`;

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] =
    useState<SortOption>("default");

  const [filterBy, setFilterBy] =
    useState<FilterOption>("all");

  // Dynamic search, filter and sorting

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const categories = service.categories.filter(
      (category) => {
        const matchesSearch =
          category.title.toLowerCase().includes(query) ||
          category.description.toLowerCase().includes(query);

        const matchesFilter =
          filterBy === "all" || Boolean(category.popular);

        return matchesSearch && matchesFilter;
      }
    );

    switch (sortBy) {
      case "popular":
        return categories.sort(
          (a, b) =>
            Number(Boolean(b.popular)) -
            Number(Boolean(a.popular))
        );

      case "az":
        return categories.sort((a, b) =>
          a.title.localeCompare(b.title)
        );

      case "za":
        return categories.sort((a, b) =>
          b.title.localeCompare(a.title)
        );

      default:
        return categories;
    }
  }, [
    service.categories,
    searchQuery,
    sortBy,
    filterBy,
  ]);

  function resetFilters() {
    setSearchQuery("");
    setSortBy("default");
    setFilterBy("all");
  }
  const qualityData = productQualityMap[service.slug];
  return (
    <section
      id={sectionId}
      className={styles.section}
      aria-labelledby={headingId}
    >
      {/* Background Pronto Watermark */}

      <div
        className={styles.brandWatermark}
        aria-hidden="true"
      >
        <Image
          src={getImagePath("/logos/pronto-icon.svg")}
          alt=""
          width={450}
          height={450}
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </div>

      <Container className={styles.container}>

        {/* Dynamic Section Heading */}

        <div className={styles.sectionHeader}>
          <div className={styles.eyebrow}>
            <span
              className={styles.brandMarks}
              aria-hidden="true"
            >
              <i />
              <i />
            </span>

            <span>{service.eyebrow}</span>

            <span className={styles.eyebrowLine} />
          </div>

          <h2
            id={headingId}
            className={styles.heading}
          >
            {service.title}{" "}

            <span className={styles.highlight}>
              {service.highlight}

              <svg
                viewBox="0 0 280 20"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 15 Q140 -7 276 13"
                  fill="none"
                  stroke="#ed001b"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className={styles.description}>
            {service.description}
          </p>
        </div>

        {/* Search and Filter Toolbar */}

        <div className={styles.catalogToolbar}>

          <div
            className={styles.resultCount}
            aria-live="polite"
          >
            Showing{" "}
            <strong>{filteredCategories.length}</strong>
            {" "}of {service.categories.length} Categories
          </div>

          <div className={styles.toolbarActions}>

            {/* Search */}

            <div className={styles.searchBox}>
              <Search
                size={20}
                className={styles.searchIcon}
                aria-hidden="true"
              />

              <input
                type="search"
                placeholder={`Search in ${service.eyebrow}...`}
                aria-label={`Search in ${service.eyebrow}`}
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                className={styles.searchInput}
              />

              {searchQuery && (
                <button
                  type="button"
                  className={styles.clearSearch}
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            {/* Filter */}

            <div className={styles.sortBox}>
              <select
                value={filterBy}
                onChange={(event) =>
                  setFilterBy(
                    event.target.value as FilterOption
                  )
                }
                className={styles.sortSelect}
                aria-label="Filter categories"
              >
                <option value="all">
                  All Categories
                </option>

                <option value="popular">
                  Popular Only
                </option>
              </select>

              <ChevronDown
                size={17}
                className={styles.sortIcon}
                aria-hidden="true"
              />
            </div>

            {/* Sorting */}

            <div className={styles.sortBox}>
              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(
                    event.target.value as SortOption
                  )
                }
                className={styles.sortSelect}
                aria-label="Sort categories"
              >
                <option value="default">
                  Sort by: Default
                </option>

                <option value="popular">
                  Popularity
                </option>

                <option value="az">
                  Name: A–Z
                </option>

                <option value="za">
                  Name: Z–A
                </option>
              </select>

              <ChevronDown
                size={17}
                className={styles.sortIcon}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Dynamic Category Cards */}

        {filteredCategories.length > 0 ? (
          <div className={styles.batteryGrid}>
            {filteredCategories.map((category) => (
              <SolutionCategoryCard
                key={category.id}
                category={category}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <Search size={44} strokeWidth={1.5} />

            <h3>No categories found</h3>

            <p>
              Try another keyword or change your filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Dynamic Bottom Features */}

        {/* {service.features.length > 0 && (
          <div className={styles.featuresBar}>
            {service.features.map((feature) => {
              const Icon = featureIcons[feature.icon];

              return (
                <div
                  key={feature.id}
                  className={styles.featureItem}
                >
                  <div className={styles.featureIcon}>
                    <Icon
                      size={40}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </div>

                  <div className={styles.featureContent}>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )} */}
        {qualityData && (
          <ProductQualitySection data={qualityData} />
        )}
      </Container>

      {/* Decorative Bottom Wave */}

      <div
        className={styles.bottomWave}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop
                offset="0%"
                stopColor="#65cf45"
              />

              <stop
                offset="50%"
                stopColor="#d6f5ce"
              />

              <stop
                offset="100%"
                stopColor="#b3eda2"
              />
            </linearGradient>
          </defs>

          <path
            d="M0,0 C420,145 950,85 1440,20 L1440,100 L0,100 Z"
            fill="#d8f3d2"
          />

          <path
            d="M0,20 C420,155 950,95 1440,38 L1440,100 L0,100 Z"
            fill={`url(#${gradientId})`}
          />

          <path
            d="M1000,100 Q1250,20 1440,30"
            fill="none"
            stroke="#28bc27"
            strokeWidth="12"
          />
        </svg>
      </div>
    </section>
  );
}