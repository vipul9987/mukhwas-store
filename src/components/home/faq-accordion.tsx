"use client";

import { useState } from "react";

type FaqItem = { question: string; answer: string };

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState(0);

  return <div className="faq-list">
    {items.map((item, i) => {
      const isOpen = open === i;
      return <div key={i} className={`faq-item${isOpen ? " faq-open" : ""}`}>
        <button className="faq-trigger" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
          <span>{item.question}</span>
          <span className="faq-icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
        </button>
        {isOpen && <div className="faq-body"><p>{item.answer}</p></div>}
      </div>;
    })}
  </div>;
}
