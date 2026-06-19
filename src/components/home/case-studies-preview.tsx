"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/constants";
import { Section, SectionHeader } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";

const featured = caseStudies.slice(0, 4);

export function CaseStudiesPreview() {
  return (
    <Section className="bg-muted/30">
      <SectionHeader
        eyebrow="Case Studies"
        title="Products I have helped build and scale"
        description="From DeFi protocols processing millions in volume to healthcare platforms serving thousands of providers — a selection of the products I have led."
      />

      <div className="space-y-px rounded-2xl overflow-hidden border border-border">
        {featured.map((study, i) => (
          <motion.div
            key={study.slug}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
          >
            <Link
              href={`/case-studies/${study.slug}`}
              className="group flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8 bg-card p-6 md:p-8 transition-colors hover:bg-accent/50"
            >
              <div className="flex items-center gap-6 flex-1 min-w-0">
                <div
                  className="hidden sm:flex w-12 h-12 rounded-xl items-center justify-center shrink-0 text-white font-semibold text-sm"
                  style={{ background: study.color }}
                >
                  {study.title.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold tracking-tight truncate">{study.title}</h3>
                  <p className="text-sm text-muted-foreground truncate">{study.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <Badge variant="outline">{study.industry}</Badge>
                <Badge variant="outline" className="hidden sm:inline-flex">{study.role}</Badge>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          View all case studies
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Section>
  );
}
