"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/lib/constants";
import { Section, SectionHeader } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";

export function InsightsPreview() {
  const featured = blogPosts.slice(0, 3);

  return (
    <Section className="bg-muted/30">
      <SectionHeader
        eyebrow="Insights"
        title="Perspectives on technology leadership"
        description="Lessons from 13 years of building products, leading teams, and helping businesses navigate technology decisions."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((post, i) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <Link
              href={`/insights/${post.slug}`}
              className="group block h-full bg-card border border-border rounded-2xl p-6 md:p-8 transition-colors hover:border-muted-foreground/30"
            >
              <div className="flex items-center justify-between mb-6">
                <Badge>{post.category}</Badge>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight leading-snug mb-3 group-hover:text-foreground transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
                <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                <span>{post.readTime}</span>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Read all insights
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Section>
  );
}
