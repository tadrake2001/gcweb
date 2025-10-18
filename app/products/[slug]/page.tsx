import ClientProductPage from "./page.client"

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  return <ClientProductPage params={resolvedParams} />
}

export function generateStaticParams() {
  return [
    {
      slug: "artemis99",
    },
    {
      slug: "chaos",
    },
    {
      slug: "ares",
    },
    {
      slug: "apollo",
    },
    {
      slug: "sweatbag",
    },
  ]
}
