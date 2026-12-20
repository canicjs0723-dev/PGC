import type { Metadata } from "next";
import FacilitiesView from "@/components/FacilitiesView";
import { pageMeta } from "@/views/meta";

export const metadata: Metadata = pageMeta("en").facilities;

export default function InformationFacilitiesPage() {
  return <FacilitiesView />;
}
