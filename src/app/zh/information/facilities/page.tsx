import type { Metadata } from "next";
import FacilitiesView from "@/components/FacilitiesView";
import { pageMeta } from "@/views/meta";

export const metadata: Metadata = pageMeta("zh").facilities;

export default function ZhInformationFacilitiesPage() {
  return <FacilitiesView />;
}
