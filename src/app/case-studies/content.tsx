"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

export function CaseStudiesContent() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4"
          >
            Case Studies
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-editorial leading-[1.1] max-w-4xl"
          >
            Products I have helped build, launch, and scale.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl"
          >
            A selection of the 50+ products I have delivered across blockchain, fintech,
            AI, gaming, healthcare, and enterprise. Each one represents a unique business
            challenge solved through technology.
          </motion.p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudies.map((study, i) => (
              <motion.div
                key={study.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 2) * 0.1, duration: 0.4 }}
              >
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group block bg-card border border-border rounded-2xl overflow-hidden transition-all hover:border-muted-foreground/30 hover:shadow-sm"
                >
                  {/* Color bar */}
                  <div className="h-1.5" style={{ background: study.color }} />

                  <div className="p-6 md:p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold text-xs"
                          style={{ background: study.color }}
                        >
                          {study.title.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold tracking-tight">{study.title}</h3>
                          <p className="text-sm text-muted-foreground">{study.subtitle}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1" />
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-2">
                      {study.overview}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">{study.industry}</Badge>
                      <Badge variant="outline">{study.role}</Badge>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
