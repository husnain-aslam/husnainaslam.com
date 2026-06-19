"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/constants";
import { Section, SectionHeader } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ServicesContent() {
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
            Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-editorial leading-[1.1] max-w-4xl"
          >
            Technology leadership that moves the needle for your business.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl"
          >
            I do not sell technology. I help businesses solve problems, capture
            opportunities, and build products that scale. Every engagement starts with
            understanding your objectives.
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <div className="space-y-0">
        {services.map((service, i) => (
          <section
            key={service.id}
            id={service.id}
            className={`border-t border-border ${i % 2 === 1 ? "bg-muted/30" : ""}`}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 md:py-32">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
              >
                {/* Header */}
                <div className="mb-16">
                  <Badge className="mb-4">0{i + 1}</Badge>
                  <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-editorial mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Content grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
                  {/* Pain Points */}
                  <div>
                    <h3 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-5">
                      Common Challenges
                    </h3>
                    <ul className="space-y-3">
                      {service.painPoints.map((point) => (
                        <li key={point} className="text-sm text-muted-foreground leading-relaxed flex gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0 mt-1.5" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div>
                    <h3 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-5">
                      What I Deliver
                    </h3>
                    <ul className="space-y-3">
                      {service.solutions.map((solution) => (
                        <li key={solution} className="text-sm text-foreground leading-relaxed flex gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Outcomes */}
                  <div>
                    <h3 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-5">
                      Expected Outcomes
                    </h3>
                    <ul className="space-y-3">
                      {service.outcomes.map((outcome) => (
                        <li key={outcome} className="text-sm text-muted-foreground leading-relaxed flex gap-2.5">
                          <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-1" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Ideal Clients */}
                  <div>
                    <h3 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-5">
                      Ideal For
                    </h3>
                    <ul className="space-y-3">
                      {service.idealClients.map((client) => (
                        <li key={client} className="text-sm text-muted-foreground leading-relaxed flex gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0 mt-1.5" />
                          {client}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <Section className="border-t border-border">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-editorial mb-4">
            Not sure which service fits?
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Most engagements combine elements of multiple services. Let us discuss your
            specific situation and I will recommend the best approach.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">
              Book a Strategy Call
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
