"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

const faqs = [
  {
    q: "You use AI — so what am I actually paying for?",
    a: "The judgment. AI writes a first draft fast; it doesn't know your users, your constraints, or when 'works' isn't 'good'. You're paying for ten years of knowing the difference — plus the speed that comes from not pretending it's 2019. You get senior-level decisions delivered at AI-era pace.",
  },
  {
    q: "What kind of projects do you take on?",
    a: "Product-focused work that needs both execution and thinking — new web apps, frontend architecture overhauls, CMS platforms, design-system-to-code. I'm at my best when quality and long-term maintainability matter, not just shipping fast.",
  },
  {
    q: "Are you available for remote work?",
    a: "Yes — fully. I've been working effectively in remote-first environments for years. I'm comfortable with async communication, different time zones, and the tooling that comes with distributed teams. Most of my recent work has been fully remote.",
  },
  {
    q: "What does your typical process look like?",
    a: "I start by understanding the problem and constraints, not jumping into code. From there I propose a technical approach, align on scope, then build iteratively with frequent check-ins. I keep communication tight, share progress early, and flag blockers before they become delays.",
  },
  {
    q: "How do I get in touch?",
    a: "The easiest way is to email me at workwithtoph@gmail.com with a brief summary of what you're working on and what kind of help you're looking for. I respond within a business day and can jump on a call to discuss scope.",
  },
];

function FAQItem({ faq, index, isInView }: { faq: typeof faqs[0]; index: number; isInView: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.15 + index * 0.08, duration: 0.6 }}
      className="border-b border-ink/10"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className="text-base md:text-lg text-ink/80 group-hover:text-ink transition-colors pr-6 font-medium">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-ink/20 text-ink/50 group-hover:border-accent group-hover:text-accent transition-colors"
        >
          {/* Drawn plus — a text "+" never optically centers in a circle */}
          <svg viewBox="0 0 10 10" className="w-2.5 h-2.5" aria-hidden="true">
            <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-ink/55 text-sm md:text-base leading-relaxed max-w-2xl">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" ref={ref} className="py-24 md:py-36 relative bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-ink/10" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Left */}
          <div className="md:col-span-4">
            <SectionHeader
              label="07 / FAQ"
              title={
                <>
                  Fair
                  <br />
                </>
              }
              accent="questions."
              isInView={isInView}
            />
          </div>

          {/* Right — accordion */}
          <div className="md:col-span-8">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} isInView={isInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
