import type { Metadata } from "next";
import { ServicesContent } from "./content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Fractional CTO, Blockchain & FinTech Development, AI Product Development, and Product Strategy services. Technology leadership that delivers measurable business outcomes.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
