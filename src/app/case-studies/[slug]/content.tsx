"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import type { CaseStudy } from "@/lib/constants";
import { caseStudies } from "@/lib/constants";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function CaseStudyDetail({ study }: { study: CaseStudy }) {
  const currentIndex = caseStudies.findIndex((s) => s.slug === study.slug);
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Case Studies
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-semibold text-sm"
                    style={{ background: study.color }}
                  >
                    {study.title.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-editorial">
                      {study.title}
                    </h1>
                  </div>
                </div>
                <p className="text-xl text-muted-foreground">{study.subtitle}</p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="lg:col-span-4 space-y-4"
            >
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-1">
                  Industry
                </p>
                <p className="text-sm">{study.industry}</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-1">
                  Role
                </p>
                <p className="text-sm">{study.role}</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-2">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visual placeholder */}
      <section className="border-y border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="aspect-[21/9] rounded-2xl bg-muted border border-border flex items-center justify-center"
            style={{ borderColor: study.color + "30" }}
          >
            <div className="text-center space-y-2">
              <div
                className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-white font-bold text-lg"
                style={{ background: study.color }}
              >
                {study.title.slice(0, 2).toUpperCase()}
              </div>
              <p className="text-xs text-muted-foreground">Project Screenshot / Visual</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-7 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4">
                Overview
              </h2>
              <p className="text-muted-foreground leading-relaxed">{study.overview}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4">
                The Challenge
              </h2>
              <p className="text-muted-foreground leading-relaxed">{study.challenge}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4">
                The Solution
              </h2>
              <p className="text-muted-foreground leading-relaxed">{study.solution}</p>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="sticky top-24"
            >
              <h2 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-6">
                Business Impact
              </h2>
              <div className="space-y-4">
                {study.impact.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 p-4 bg-card border border-border rounded-xl"
                  >
                    <CheckCircle2 className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                    <p className="text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Next case study */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-2">
                Next Case Study
              </p>
              <Link
                href={`/case-studies/${nextStudy.slug}`}
                className="group inline-flex items-center gap-3 text-2xl font-semibold tracking-tight hover:text-muted-foreground transition-colors"
              >
                {nextStudy.title}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="text-sm text-muted-foreground mt-1">{nextStudy.subtitle}</p>
            </div>
            <Button asChild>
              <Link href="/contact">
                Discuss Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
