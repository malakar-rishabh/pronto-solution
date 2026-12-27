import { notFound } from "next/navigation";

import ProductCatalog from
  "@/components/website/sections/product-catalog/ProductCatalog";

import ServiceSolutionsSection from
  "@/components/website/sections/services/ServiceSolutionsSection";

import { productCategories } from "@/data/products.data";

import { inverterSeries } from "@/data/inverters.data";

import {
  getInverterSeriesSolution,
} from "@/data/service-solutions.data";

export const dynamicParams = false;

export function generateStaticParams() {
  const batteryRoutes = productCategories
    .filter(
      (item) => item.serviceSlug !== "solar-inverters"
    )
    .map((item) => ({
      slug: item.serviceSlug,
      category: item.slug,
    }));

  const inverterRoutes = inverterSeries.map(
    (series) => ({
      slug: "solar-inverters",
      category: series.slug,
    })
  );

  return [...batteryRoutes, ...inverterRoutes];
}

interface CategoryPageProps {
  params: Promise<{
    slug: string;
    category: string;
  }>;
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { slug, category } = await params;

  // Inverter series: display subcategories

  if (slug === "solar-inverters") {
    const series = getInverterSeriesSolution(category);

    if (!series) {
      notFound();
    }

    return (
      <ServiceSolutionsSection
        key={`${slug}/${category}`}
        service={series}
      />
    );
  }

  // Batteries: display products directly

  const categoryData = productCategories.find(
    (item) =>
      item.serviceSlug === slug &&
      item.slug === category
  );

  if (!categoryData) {
    notFound();
  }

  return (
    <ProductCatalog
      key={`${slug}/${category}`}
      category={categoryData}
    />
  );
}