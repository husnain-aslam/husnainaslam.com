import type { Metadata } from "next";
import { CaseStudiesContent } from "./content";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore 50+ products delivered across blockchain, fintech, AI, gaming, healthcare, and enterprise — from DeFi protocols to healthcare platforms.",
};

export default function CaseStudiesPage() {
  return <CaseStudiesContent />;
}
