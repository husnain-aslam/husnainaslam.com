"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { experiences } from "@/lib/constants";
import { Section } from "@/components/shared/section";
import { cn } from "@/lib/utils";

const skills = [
  { category: "Leadership", items: ["Technology Strategy", "Team Building", "Agile/SCRUM", "Product Management", "Stakeholder Management"] },
  { category: "Blockchain", items: ["Smart Contracts", "DeFi Protocols", "NFT Standards", "Multi-chain Architecture", "Tokenomics"] },
  { category: "Backend", items: ["Node.js", "Python", "REST APIs", "GraphQL", "Microservices"] },
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "React Native", "Web3 Integration"] },
  { category: "Infrastructure", items: ["AWS", "Docker", "CI/CD", "PostgreSQL", "Redis"] },
  { category: "AI/ML", items: ["LLM Integration", "ML Pipelines", "Data Architecture", "AI Product Strategy"] },
];

export function ExperienceContent() {
  const [expandedIndex, setExpandedIndex] = useState(0);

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
            Experience
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-editorial leading-[1.1] max-w-4xl"
          >
            13 years of building, leading, and shipping.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl"
          >
            Every role taught me something different about building great products. The
            technical skills opened doors — the leadership skills built companies.
          </motion.p>
        </div>
      </section>

      {/* Timeline */}
      <Section className="border-t border-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Timeline */}
          <div className="lg:col-span-7">
            <h2 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-8">
              Career Timeline
            </h2>

            <div className="space-y-4">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <button
                    onClick={() => setExpandedIndex(expandedIndex === i ? -1 : i)}
                    className={cn(
                      "w-full text-left border rounded-2xl transition-all",
                      expandedIndex === i
                        ? "border-foreground/20 bg-card shadow-sm"
                        : "border-border bg-card hover:border-muted-foreground/30"
                    )}
                  >
                    <div className="flex items-center justify-between p-6 md:p-8">
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight">{exp.company}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{exp.period}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="hidden sm:block text-xs text-muted-foreground">
                          {exp.roles.length} {exp.roles.length === 1 ? "role" : "roles"}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-muted-foreground transition-transform",
                            expandedIndex === i && "rotate-180"
                          )}
                        />
                      </div>
                    </div>

                    <AnimatePresence>
                      {expandedIndex === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 md:px-8 md:pb-8 border-t border-border">
                            <div className="pt-6 space-y-6">
                              {exp.roles.map((role, ri) => (
                                <motion.div
                                  key={role.title}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: ri * 0.05 }}
                                  className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-6"
                                >
                                  <h4 className="text-sm font-medium">{role.title}</h4>
                                  <p className="md:col-span-2 text-sm text-muted-foreground leading-relaxed">
                                    {role.description}
                                  </p>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-8">
                Core Competencies
              </h2>

              <div className="space-y-8">
                {skills.map((group, i) => (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                  >
                    <h3 className="text-sm font-medium mb-3">{group.category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
