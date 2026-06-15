"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "I work best on product-focused frontend projects that require both execution and strategic thinking — new web apps, frontend architecture overhauls, CMS platform builds, and design-system-to-code work. I prefer projects where code quality and long-term maintainability matter, not just shipping fast.",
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
      className="border-b border-black/10"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className="text-base md:text-lg text-black/80 group-hover:text-black transition-colors pr-6 font-medium">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-black/20 text-black/50 text-lg leading-none"
        >
          +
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
            <p className="pb-6 text-black/55 text-sm md:text-base leading-relaxed max-w-2xl">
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
    <section id="faq" ref={ref} className="py-24 md:py-36 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/8 to-transparent" />

      <div className="max-w-8xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Left */}
          <div className="md:col-span-4">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase block mb-4"
            >
              05 / FAQ
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-[#0a0a0a]"
            >
              Common
              <br />
              <span className="gradient-text">Questions.</span>
            </motion.h2>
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
