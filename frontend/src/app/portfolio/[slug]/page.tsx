export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: "residential-solar-project" },
    { slug: "commercial-solar-project" },
    { slug: "industrial-solar-project" },
  ];
}

interface PortfolioPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function PortfolioPage({
  params,
}: PortfolioPageProps) {
  const { slug } = await params;

  return (
    <main style={{ padding: "80px 24px" }}>
      <h1 style={{ textTransform: "capitalize" }}>
        {slug.replace(/-/g, " ")}
      </h1>

      <p>Project details coming soon.</p>
    </main>
  );
}