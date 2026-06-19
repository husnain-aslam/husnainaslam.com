import type { Metadata } from "next";
import { ExperienceContent } from "./content";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "13+ years of technology leadership — from Android developer to CTO. Interactive timeline of roles, responsibilities, and growth across Freelance, Troon Technologies, and DHRP/ARMUP.",
};

export default function ExperiencePage() {
  return <ExperienceContent />;
}
