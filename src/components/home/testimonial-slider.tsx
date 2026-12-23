"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Review = { quote: string; author: string };

export function TestimonialSlider({ reviews }: { reviews: Review[] }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(null);

  const count = reviews.length;

  const goTo = useCallback((index: number) => {
    const next = ((index % count) + count) % count;
    setActive(next);
    track.current?.children[next]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [count]);

  // Auto-advance every 5s, pause on hover
  useEffect(() => {
    timer.current = setInterval(() => goTo(active + 1), 5000);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [active, goTo]);

  function pause() { if (timer.current) clearInterval(timer.current); }
  function resume() { timer.current = setInterval(() => goTo(active + 1), 5000); }

  return <div className="testimonial-slider" onMouseEnter={pause} onMouseLeave={resume}>
    <div className="testimonial-track" ref={track}>
      {reviews.map(({ quote, author }, i) => (
        <blockquote key={`${author}-${quote}`} className={`testimonial-slide${i === active ? " active" : ""}`}>
          <span className="testimonial-quote" aria-hidden="true">"</span>
          <p>{quote}</p>
          <footer>— {author}</footer>
        </blockquote>
      ))}
    </div>
    <div className="testimonial-controls">
      <button className="testimonial-arrow" aria-label="Previous review" onClick={() => goTo(active - 1)}>‹</button>
      <div className="testimonial-dots">
        {reviews.map((_, i) => (
          <button key={i} className={`testimonial-dot${i === active ? " active" : ""}`}
            aria-label={`Go to review ${i + 1}`} onClick={() => goTo(i)} />
        ))}
      </div>
      <button className="testimonial-arrow" aria-label="Next review" onClick={() => goTo(active + 1)}>›</button>
    </div>
  </div>;
}
