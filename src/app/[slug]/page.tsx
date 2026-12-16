import { notFound } from "next/navigation";
import { sites } from "@/data/people";
import Site, { siteMetadata } from "@/components/Site";

export const dynamicParams = false;

export function generateStaticParams() {
  return sites.map(({ slug }) => ({ slug }));
}

async function resolveSite(params: PageProps<"/[slug]">["params"]) {
  const { slug } = await params;
  return sites.find(site => site.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/[slug]">) {
  return siteMetadata(await resolveSite(params));
}

export default async function ProfilePage({ params }: PageProps<"/[slug]">) {
  return <Site site={await resolveSite(params)} />;
}
