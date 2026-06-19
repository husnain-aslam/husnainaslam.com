import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/constants";
import { CaseStudyDetail } from "./content";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};

  return {
    title: `${study.title} — Case Study`,
    description: study.overview,
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) notFound();

  return <CaseStudyDetail study={study} />;
}
