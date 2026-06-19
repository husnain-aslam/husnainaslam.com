import { Hero } from "@/components/home/hero";
import { Metrics } from "@/components/home/metrics";
import { ServicesPreview } from "@/components/home/services-preview";
import { CaseStudiesPreview } from "@/components/home/case-studies-preview";
import { Process } from "@/components/home/process";
import { InsightsPreview } from "@/components/home/insights-preview";
import { CTA } from "@/components/home/cta";
import { FAQSchema } from "@/components/shared/faq-schema";

export default function Home() {
  return (
    <>
      <FAQSchema />
      <Hero />
      <Metrics />
      <ServicesPreview />
      <CaseStudiesPreview />
      <Process />
      <InsightsPreview />
      <CTA />
    </>
  );
}
