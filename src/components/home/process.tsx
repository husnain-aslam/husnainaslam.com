"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/shared/section";

const steps = [
  {
    number: "01",
    title: "Discovery & Assessment",
    description:
      "I start by understanding your business, market, and existing technology landscape. This is not about jumping to solutions — it is about understanding the real problem worth solving.",
    details: ["Stakeholder interviews", "Technical audit", "Market context analysis", "Opportunity mapping"],
  },
  {
    number: "02",
    title: "Strategy & Architecture",
    description:
      "With a clear understanding of objectives, I define the technology strategy, system architecture, and delivery roadmap aligned with your business milestones.",
    details: ["Technology strategy", "System architecture", "Team structure design", "Delivery roadmap"],
  },
  {
    number: "03",
    title: "Execution & Delivery",
    description:
      "I work alongside your team — or build the team — to execute. This means hands-on leadership, not slide decks. I write code, review PRs, and unblock engineers.",
    details: ["Sprint planning", "Technical leadership", "Code review", "Risk mitigation"],
  },
  {
    number: "04",
    title: "Scale & Optimize",
    description:
      "As the product matures, I help optimize for performance, reliability, and team autonomy — ensuring the organization can sustain velocity without depending on any single person.",
    details: ["Performance optimization", "Process improvement", "Knowledge transfer", "Team empowerment"],
  },
];

export function Process() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Process"
        title="How I work with clients"
        description="A structured approach that adapts to where you are. Whether you are starting from zero or scaling an existing product."
      />

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[27px] top-0 bottom-0 w-px bg-border hidden md:block" />

        <div className="space-y-12 md:space-y-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12"
            >
              {/* Number */}
              <div className="md:col-span-1 flex items-start">
                <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-xl bg-card border border-border">
                  <span className="text-sm font-mono font-medium text-muted-foreground">{step.number}</span>
                </div>
              </div>

              {/* Content */}
              <div className="md:col-span-5">
                <h3 className="text-xl font-semibold tracking-tight mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>

              {/* Details */}
              <div className="md:col-span-6">
                <div className="grid grid-cols-2 gap-3">
                  {step.details.map((detail) => (
                    <div key={detail} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <div className="h-1 w-1 rounded-full bg-muted-foreground shrink-0" />
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
