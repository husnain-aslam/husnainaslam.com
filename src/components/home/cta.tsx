"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30 dark:opacity-15" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-6">
            Let&apos;s Talk
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-editorial leading-[1.1]">
            Have a product challenge?
            <br />
            <span className="text-muted-foreground">Let&apos;s solve it together.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            Whether you need a fractional CTO, a technical co-founder, or a strategic advisor —
            I am here to help you build, scale, and deliver.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg">
              <Link href="/contact">
                Book a Strategy Call
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="mailto:husnain@husnainalslam.com">
                Send an Email
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
