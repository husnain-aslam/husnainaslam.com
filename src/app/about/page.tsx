import type { Metadata } from "next";
import { AboutContent } from "./content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Husnain Aslam is a technology executive with 13+ years of experience. From Android developer to CTO — the journey, philosophy, and leadership approach behind 50+ delivered products.",
};

export default function AboutPage() {
  return <AboutContent />;
}
