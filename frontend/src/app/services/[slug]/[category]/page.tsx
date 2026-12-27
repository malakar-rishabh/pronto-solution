import { notFound } from "next/navigation";

import ProductCatalog from
  "@/components/website/sections/product-catalog/ProductCatalog";

import { productCategories } from "@/data/products.data";

export const dynamicParams = false;

// Generate all battery and inverter category routes
export function generateStaticParams() {
  return productCategories.map((category) => ({
    slug: category.serviceSlug,
    category: category.slug,
  }));
}

interface CategoryPageProps {
  params: Promise<{
    slug: string;
    category: string;
  }>;
}

// Reusable category lookup
function getProductCategory(
  slug: string,
  category: string
) {
  return productCategories.find(
    (item) =>
      item.serviceSlug === slug &&
      item.slug === category
  );
}

// Dynamic SEO metadata
export async function generateMetadata({
  params,
}: CategoryPageProps) {
  const { slug, category } = await params;

  const categoryData = getProductCategory(
    slug,
    category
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

// Dynamic product catalog
export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { slug, category } = await params;

  const categoryData = getProductCategory(
    slug,
    category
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