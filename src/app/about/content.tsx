"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/shared/section";
import { AnimatedElement } from "@/components/shared/animated-element";

const journeySteps = [
  {
    year: "2014",
    title: "Android Developer",
    description:
      "Started building mobile applications for clients worldwide. Learned the fundamentals of shipping products that real users depend on — reliability, performance, and user experience are not optional.",
  },
  {
    year: "2016",
    title: "Full Stack Engineer",
    description:
      "Expanded from mobile into web development, building end-to-end applications with modern JavaScript frameworks, REST APIs, and cloud infrastructure. Started seeing the full picture of how technology products come together.",
  },
  {
    year: "2018",
    title: "Blockchain Specialist",
    description:
      "Recognized the transformative potential of blockchain early and invested heavily in smart contract development, DeFi protocols, and decentralized architectures. Built some of the earliest production blockchain products in the region.",
  },
  {
    year: "2020",
    title: "Project Manager & SCRUM Master",
    description:
      "Transitioned into leadership roles, managing cross-functional teams and introducing agile methodologies. Learned that the hardest problems in technology are usually people problems, not technical ones.",
  },
  {
    year: "2021",
    title: "Product Owner",
    description:
      "Took ownership of product strategy, bridging the gap between business objectives and engineering execution. Developed the discipline of saying no to features that do not move the needle.",
  },
  {
    year: "2022",
    title: "Chief Technology Officer",
    description:
      "Stepped into the CTO role, defining technology vision across multiple products, building engineering teams, and establishing the processes and culture that enable sustained delivery excellence.",
  },
];

const philosophyPillars = [
  {
    title: "Ownership",
    description:
      "I treat every product I work on as if I built it from scratch. This means caring about the details — code quality, user experience, operational reliability — not just the features on the roadmap.",
  },
  {
    title: "Delivery Excellence",
    description:
      "Strategy without execution is a slide deck. I measure success by what ships to production, what metrics improve, and what problems get solved — not by the elegance of the plan.",
  },
  {
    title: "Team Empowerment",
    description:
      "The best technology leaders make themselves unnecessary. I invest heavily in growing engineers, establishing clear standards, and building the systems that allow teams to move fast with confidence.",
  },
  {
    title: "Customer Success",
    description:
      "Technology exists to serve users and businesses. Every architecture decision, every sprint priority, every technical trade-off should trace back to a clear understanding of customer value.",
  },
];

export function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4"
              >
                About
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-editorial leading-[1.1]"
              >
                From writing my first Android app to leading technology organizations.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl"
              >
                13 years of building, breaking, and rebuilding technology products have taught me
                that the best technology leaders are not the ones with the most impressive
                technical skills — they are the ones who understand how to connect technology
                decisions to business outcomes.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="aspect-[4/5] rounded-2xl bg-muted border border-border overflow-hidden relative">
                <Image
                  src="/images/Husnain Passport Size picture.jpg"
                  alt="Husnain Aslam"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <Section className="border-t border-border bg-muted/30">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <AnimatedElement>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-editorial mb-6">
                The short version
              </h2>
            </AnimatedElement>
            <AnimatedElement delay={0.1}>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I am a technology executive with 13+ years of experience delivering blockchain,
                fintech, mobile, AI, and enterprise products. I have led multidisciplinary teams,
                served as CTO, Product Owner, SCRUM Master, and Solution Architect, helping
                startups and enterprises transform ideas into successful products.
              </p>
            </AnimatedElement>
            <AnimatedElement delay={0.2}>
              <p className="text-muted-foreground leading-relaxed">
                My approach is simple: understand the business problem deeply, make pragmatic
                technology decisions, build great teams, and ship relentlessly. I have done this
                across 50+ products for clients ranging from early-stage startups to established
                enterprises.
              </p>
            </AnimatedElement>
          </div>
          <div>
            <AnimatedElement>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-editorial mb-6">
                What I believe
              </h2>
            </AnimatedElement>
            <AnimatedElement delay={0.1}>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Technology is a means, not an end. The best CTOs I have met do not lead with
                their tech stack — they lead with their understanding of the business, the
                market, and the customer.
              </p>
            </AnimatedElement>
            <AnimatedElement delay={0.2}>
              <p className="text-muted-foreground leading-relaxed">
                I believe in building products that matter, in teams that last, and in
                architectures that can evolve. I believe the best code is code that does not need
                to be explained, and the best process is one the team actually follows.
              </p>
            </AnimatedElement>
          </div>
        </div>
      </Section>

      {/* Journey */}
      <Section>
        <SectionHeader
          eyebrow="Journey"
          title="How I got here"
          description="The path from mobile developer to CTO was not linear — but every role shaped how I think about building products and leading teams today."
        />

        <div className="relative">
          <div className="absolute left-[27px] top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-10 md:space-y-14">
            {journeySteps.map((step, i) => (
              <motion.div
                key={step.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-12"
              >
                <div className="md:col-span-1 flex items-start">
                  <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-xl bg-card border border-border">
                    <span className="text-sm font-mono font-medium text-muted-foreground">
                      {step.year}
                    </span>
                  </div>
                </div>
                <div className="md:col-span-11">
                  <h3 className="text-xl font-semibold tracking-tight mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Leadership Philosophy */}
      <Section className="border-t border-border bg-muted/30">
        <SectionHeader
          eyebrow="Philosophy"
          title="How I lead"
          description="Four principles that guide every engagement, every product decision, and every team interaction."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {philosophyPillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-card border border-border rounded-2xl p-8"
            >
              <div className="text-xs font-mono text-muted-foreground mb-4">
                0{i + 1}
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-3">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
}
