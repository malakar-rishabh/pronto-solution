import { notFound } from "next/navigation";

import ProductCatalog from
  "@/components/website/sections/product-catalog/ProductCatalog";

import {
  inverterSeries,
  getInverterSubcategory,
} from "@/data/inverters.data";

import { productCategories } from "@/data/products.data";

export const dynamicParams = false;

export function generateStaticParams() {
  return inverterSeries.flatMap((series) =>
    series.subcategories.map((subcategory) => ({
      slug: "solar-inverters",
      category: series.slug,
      subcategory: subcategory.slug,
    }))
  );
}

interface SubcategoryPageProps {
  params: Promise<{
    slug: string;
    category: string;
    subcategory: string;
  }>;
}

export async function generateMetadata({
  params,
}: SubcategoryPageProps) {
  const {
    slug,
    category,
    subcategory,
  } = await params;

  const subcategoryData =
    slug === "solar-inverters"
      ? getInverterSubcategory(category, subcategory)
      : undefined;

  if (!subcategoryData) {
    return {
      title: "Category Not Found | Pronto Solutions",
    };
  }

  return {
    title: `${subcategoryData.title} | Pronto Solutions`,
    description: subcategoryData.description,
  };
}

export default async function SubcategoryPage({
  params,
}: SubcategoryPageProps) {
  const {
    slug,
    category,
    subcategory,
  } = await params;

  if (slug !== "solar-inverters") {
    notFound();
  }

  const subcategoryData =
    getInverterSubcategory(category, subcategory);

  if (!subcategoryData) {
    notFound();
  }

  const productCategory = productCategories.find(
    (item) =>
      item.serviceSlug === slug &&
      item.slug === subcategory
  );

  if (!productCategory) {
    notFound();
  }

  return (
    <ProductCatalog
      key={`${slug}/${category}/${subcategory}`}
      category={productCategory}
    />
  );
}