import { OG_SIZE, ogCard } from "@/components/seo/og-card";
import { SITE_DESCRIPTION, SITE_NAME } from "@/components/seo/page-metadata";

export const dynamic = "force-static";
export const alt = SITE_NAME;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ title: "The design system behind Tallwatch", description: SITE_DESCRIPTION });
}
