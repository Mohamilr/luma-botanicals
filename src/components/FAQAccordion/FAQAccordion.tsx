"use client";

import { useState } from "react";
import { IconGlyph } from "@/components/IconGlyph/IconGlyph";

type FAQAccordionProps = {
  items: Array<{
    question: string;
    answer: string;
  }>;
};

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="grid gap-4">
      {items.map((faq, index) => {
        const isOpen = openIndex === index;

        return (
          <article
            key={faq.question}
            className={`rounded-[1.5rem] border border-border bg-card p-5 transition ${
              isOpen ? "faq-open-shadow" : ""
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left text-lg font-bold"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span>{faq.question}</span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-primary">
                <IconGlyph
                  icon={isOpen ? "solar:minus-circle-linear" : "solar:add-circle-linear"}
                  size={20}
                />
              </span>
            </button>
            {isOpen && (
              <p className="mt-3 text-body leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}
