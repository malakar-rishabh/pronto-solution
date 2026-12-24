
import BatterySolutionsSection from "@/components/website/sections/battery-solutions/BatterySolutionsSection";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: "lithium-batteries" },
    { slug: "solar-inverters" },
    { slug: "solar-power-plants" },
    { slug: "solar-street-lights" },
    { slug: "residential-solar" },
    { slug: "commercial-industrial-solar" },
  ];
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

  if (slug === "lithium-batteries") {
    return <BatterySolutionsSection />;
  }

  const title = slug
    .split("-")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");

  return (
    <main style={{ padding: "80px 24px" }}>
      <h1>{title}</h1>
      <p>Detailed information coming soon.</p>
    </main>
  );
}
