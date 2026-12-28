import type { Metadata } from "next";
import { notFound } from "next/navigation";

import SolutionDetails from
  "@/components/website/sections/solutions/SolutionDetails";

import {
  solutionDetails,
  getSolutionDetails,
} from "@/data/solution-details.data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return solutionDetails.map((solution) => ({
    slug: solution.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const solution = getSolutionDetails(slug);

  if (!solution) {
    return {
      title: "Solution Not Found | Pronto Solutions",
    };
  }

  return {
    title:
      `${solution.title} ${solution.highlight} | Pronto Solutions`,
    description: solution.description,
  };
}

export default async function SolutionPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const solution = getSolutionDetails(slug);

  if (!solution) {
    notFound();
  }

  return <SolutionDetails solution={solution} />;
}