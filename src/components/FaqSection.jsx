import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqData } from "../data/site.js";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="scroll-mt-20 bg-neutral-50 py-24 md:py-36 border-t border-neutral-200/80">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary">
            <HelpCircle className="h-4 w-4" />
            <span>Platform Inquiry</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-neutral-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600">
            Details regarding system architecture, offline capabilities, and payment recording.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqData.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-hidden focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-neutral-900 pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-brand-soft text-brand-primary" : ""
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" aria-hidden="true" />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-neutral-100 bg-orange-50/20 px-6 py-5 text-xs sm:text-sm leading-relaxed text-neutral-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
