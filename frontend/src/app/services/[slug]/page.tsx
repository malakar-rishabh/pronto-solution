import { notFound } from "next/navigation";

import ServiceSolutionsSection from
  "@/components/website/sections/services/ServiceSolutionsSection";

import {
  serviceSolutions,
  getServiceSolution,
} from "@/data/service-solutions.data";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSolutions.map((service) => ({
    slug: service.slug,
  }));
}

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ServicePageProps) {
  const { slug } = await params;

  const service = getServiceSolution(slug);

  if (!service) {
    return {
      title: "Service Not Found | Pronto Solutions",
    };
  }

  return {
    title: `${service.title} ${service.highlight} | Pronto Solutions`,
    description: service.description,
  };
}

export default async function ServicePage({
  params,
}: ServicePageProps) {
  const { slug } = await params;

  const service = getServiceSolution(slug);

  if (!service) {
    notFound();
  }

  return (
    <ServiceSolutionsSection
      key={slug}
      service={service}
    />
  );
}