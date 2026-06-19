import type { Metadata } from "next";
import { InsightsContent } from "./content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives on technology leadership, blockchain, fintech, AI, and building products that scale — from a CTO with 13+ years of experience.",
};

export default function InsightsPage() {
  return <InsightsContent />;
}
