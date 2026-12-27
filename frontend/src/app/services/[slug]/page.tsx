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

export default async function ServicePage({
  params,
}: ServicePageProps) {
  const { slug } = await params;

  const service = getServiceSolution(slug);

  if (!service) {
    notFound();
  }

  return (
    <ServiceSolutionsSection service={service} />
  );
}