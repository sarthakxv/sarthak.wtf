import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { CuratedView } from "@/components/curated/CuratedView";
import { getCuratedItem } from "@/lib/curated";

export const metadata: Metadata = pageMetadata({
  title: "Curated | Sarthak Verma",
  description: "A curated supply of things I own, rendered in 3D.",
  path: "/curated",
});

export default async function CuratedPage({
  searchParams,
}: {
  searchParams: Promise<{ item?: string | string[] }>;
}) {
  const { item } = await searchParams;
  const slug = Array.isArray(item) ? item[0] : item;
  return <CuratedView item={getCuratedItem(slug)} />;
}
