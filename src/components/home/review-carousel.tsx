"use client";

import { useRef } from "react";

type Review = { quote: string; author: string; product?: string };

export function ReviewCarousel({ reviews }: { reviews: Review[] }) {
  const rail = useRef<HTMLDivElement>(null);

  function scroll(dir: number) {
    if (!rail.current) return;
    const card = rail.current.firstElementChild as HTMLElement | null;
    if (!card) return;
    rail.current.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  }

  return <div className="review-carousel-wrap">
    <div className="review-carousel" ref={rail}>
      {reviews.map((r, i) => (
        <blockquote key={i} className="review-card">
          <span className="review-quote" aria-hidden="true">"</span>
          <p>{r.quote}</p>
          <footer>
            {r.product && <strong>{r.product}</strong>}
            <span>{r.author}</span>
          </footer>
        </blockquote>
      ))}
    </div>
    <div className="review-nav">
      <button className="carousel-arrow" aria-label="Previous reviews" onClick={() => scroll(-1)}>‹</button>
      <button className="carousel-arrow" aria-label="Next reviews" onClick={() => scroll(1)}>›</button>
    </div>
  </div>;
}
