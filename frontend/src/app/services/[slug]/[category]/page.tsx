import { notFound } from "next/navigation";

import ProductCatalog from "@/components/website/sections/product-catalog/ProductCatalog";

import { productCategories } from "@/data/products.data";

import { batteries } from "@/data/batteries.data";

export const dynamicParams = false;

export function generateStaticParams() {
  return batteries.map((battery) => ({
    slug: "lithium-batteries",
    category: battery.href.split("/").filter(Boolean).pop()!,
  }));
}

interface CategoryPageProps {
  params: Promise<{
    slug: string;
    category: string;
  }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps) {
  const { slug, category } = await params;

  const categoryData = productCategories.find(
    (item) =>
      item.serviceSlug === slug &&
      item.slug === category
  );

  if (!categoryData) {
    return {
      title: "Category Not Found | Pronto Solutions",
    };
  }

  return {
    title: `${categoryData.title} ${categoryData.highlight} | Pronto Solutions`,
    description: categoryData.description,
  };
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { slug, category } = await params;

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