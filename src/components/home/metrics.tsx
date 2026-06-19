"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { metrics } from "@/lib/constants";
import { Section } from "@/components/shared/section";

function AnimatedNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState("0");

  const numericPart = parseInt(value.replace(/\D/g, ""));
  const suffix = value.replace(/\d/g, "");

  useEffect(() => {
    if (!isInView || isNaN(numericPart)) {
      if (isInView) setDisplayValue(value);
      return;
    }

    let frame = 0;
    const totalFrames = 40;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(numericPart * eased);
      setDisplayValue(current + suffix);

      if (frame === totalFrames) clearInterval(counter);
    }, 30);

    return () => clearInterval(counter);
  }, [isInView, numericPart, suffix, value]);

  return <span ref={ref}>{displayValue}</span>;
}

export function Metrics() {
  return (
    <Section className="py-16 md:py-20 border-y border-border bg-muted/30">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="relative"
          >
            {i > 0 && (
              <div className="absolute left-0 top-0 bottom-0 -ml-4 lg:-ml-6 w-px bg-border hidden lg:block" />
            )}
            <p className="text-3xl md:text-4xl font-semibold tracking-tight text-editorial">
              <AnimatedNumber value={metric.value} />
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">{metric.label}</p>
            <p className="mt-1 text-xs text-muted-foreground">{metric.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
