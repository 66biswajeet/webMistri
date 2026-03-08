"use client";

import React, { useState } from "react";
import FaqItem from "./FaqItem";

const FAQS = [
  {
    q: "How long does it take to deliver a pre-built application or website?",
    a: "Delivery timelines depend on the chosen package — typically 2–6 weeks for prebuilt solutions and 4–12+ weeks for custom development depending on scope.",
  },
  {
    q: "Do you provide the complete source code after development?",
    a: "Yes — we provide the source code along with deployment instructions. Licensing terms depend on the chosen plan.",
  },
  {
    q: "What's the difference between a pre-built and a custom development project?",
    a: "Pre-built solutions are ready-made with minimal customization; custom projects are built from scratch to your exact requirements.",
  },
  {
    q: "Do you provide maintenance and support after delivery?",
    a: "Yes — we offer maintenance and support packages ranging from basic bug fixes to full managed services.",
  },
  {
    q: "What technologies do you use for development?",
    a: "We commonly use Next.js, React, Node.js, Tailwind CSS, and popular databases depending on project needs.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[url('/assets/faq-bg.png')] bg-cover bg-center py-20">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left: big heading */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          {/* Right: FAQ list */}
          <div>
            {FAQS.map((f, idx) => (
              <FaqItem
                key={idx}
                question={f.q}
                answer={f.a}
                isOpen={openIndex === idx}
                onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
