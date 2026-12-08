import page from "@/content/pages/motorway-challan-check";
import GuidePage from "@/app/components/GuidePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(page);

export default function Page() {
  return <GuidePage page={page} />;
}
