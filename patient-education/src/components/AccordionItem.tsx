"use client";

import { useState } from "react";

type AccordionItemProps = {
  question: string;
  answer: string;
};

export default function AccordionItem({ question, answer }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-stone-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-stone-50 transition-colors gap-4"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-stone-800 text-base leading-snug">{question}</span>
        <svg
          className={`w-5 h-5 text-rose-600 flex-shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-5 pb-5 pt-1 bg-white border-t border-stone-100">
          <p className="text-stone-700 text-base leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}
