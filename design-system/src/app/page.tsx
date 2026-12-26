import { CatalogIndex } from "@/components/catalog/catalog-index";
import { pageMetadata, SITE_DESCRIPTION } from "@/components/seo/page-metadata";

export const metadata = pageMetadata({ description: SITE_DESCRIPTION, path: "/" });

export default function OverviewPage() {
  return <CatalogIndex />;
}
