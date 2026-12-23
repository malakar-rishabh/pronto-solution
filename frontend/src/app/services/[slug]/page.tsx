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

  const title = slug.replace(/-/g, " ");

  return (
    <main style={{ padding: "80px 24px" }}>
      <h1 style={{ textTransform: "capitalize" }}>
        {title}
      </h1>

      <p>Detailed information coming soon.</p>
    </main>
  );
}