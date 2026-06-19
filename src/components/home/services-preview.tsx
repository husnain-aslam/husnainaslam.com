"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Layers, Brain, Compass } from "lucide-react";
import { services } from "@/lib/constants";
import { Section, SectionHeader } from "@/components/shared/section";

const iconMap: Record<string, React.ElementType> = {
  strategy: Compass,
  blockchain: Shield,
  ai: Brain,
  product: Layers,
};

export function ServicesPreview() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Services"
        title="How I help businesses build and scale"
        description="Every engagement starts with understanding your business objectives. Technology decisions follow strategy, not the other way around."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden border border-border">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon] || Layers;
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <Link
                href={`/services#${service.id}`}
                className="group block bg-card p-8 md:p-10 h-full transition-colors hover:bg-accent/50"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 rounded-xl bg-muted border border-border">
                    <Icon className="h-5 w-5 text-foreground" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.subtitle}</p>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Explore all services
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Section>
  );
}
