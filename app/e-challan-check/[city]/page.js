import { notFound } from "next/navigation";
import GuidePage from "@/app/components/GuidePage";
import { CITIES, getCity } from "@/content/cities";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const page = getCity(city);
  return page ? pageMetadata(page) : {};
}

export default async function CityPage({ params }) {
  const { city } = await params;
  const page = getCity(city);
  if (!page) notFound();
  return <GuidePage page={page} />;
}
