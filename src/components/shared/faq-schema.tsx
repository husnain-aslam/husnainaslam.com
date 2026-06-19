const faqData = [
  {
    question: "What does a Fractional CTO do?",
    answer:
      "A Fractional CTO provides strategic technology leadership on a part-time or project basis. This includes defining technology strategy, making architecture decisions, building and leading engineering teams, and ensuring technology execution aligns with business objectives — without the cost of a full-time executive.",
  },
  {
    question: "Who should hire a Fractional CTO?",
    answer:
      "Fractional CTO services are ideal for seed to Series B startups without a technical co-founder, companies between CTOs, non-technical founders building tech products, and enterprises launching new digital products or divisions.",
  },
  {
    question: "What industries does Husnain Aslam specialize in?",
    answer:
      "Husnain specializes in blockchain, fintech, AI, and enterprise technology products. He has delivered 50+ products across DeFi, digital payments, NFT platforms, healthcare technology, gaming, and data analytics.",
  },
  {
    question: "How does the engagement process work?",
    answer:
      "Every engagement begins with a discovery call to understand your business, challenges, and objectives. From there, a tailored proposal is created covering scope, timeline, and expected outcomes. Engagements can range from focused advisory to hands-on technical leadership.",
  },
  {
    question: "What is the difference between a CTO and a Fractional CTO?",
    answer:
      "A full-time CTO is a permanent executive, while a Fractional CTO provides the same strategic leadership on a flexible, part-time basis. This is particularly valuable for startups that need senior technical leadership but are not ready for a full-time executive hire.",
  },
];

export function FAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
