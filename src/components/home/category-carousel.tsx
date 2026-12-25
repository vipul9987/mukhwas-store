"use client";

import { useRef } from "react";
import Link from "next/link";

export type CategorySlide = {
  id: string;
  name: string;
  image: string;
  color: string;
  href: string;
};

export function CategoryCarousel({ categories }: { categories: CategorySlide[] }) {
  const rail = useRef<HTMLDivElement>(null);

  function scroll(dir: number) {
    if (!rail.current) return;
    const card = rail.current.firstElementChild as HTMLElement | null;
    if (!card) return;
    rail.current.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  }

  return <div className="cat-carousel-wrap">
    <div className="cat-carousel" ref={rail}>
      {categories.map(cat => (
        <Link key={cat.id} className="cat-slide" href={cat.href}>
          <div className="cat-slide-card">
            <div className="cat-slide-img" style={{ backgroundColor: cat.color }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cat.image} alt={cat.name} loading="lazy" />
            </div>
          </div>
          <span className="cat-slide-name">{cat.name}</span>
        </Link>
      ))}
    </div>
    <button className="carousel-arrow carousel-arrow--left" aria-label="Scroll categories left" onClick={() => scroll(-1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
    <button className="carousel-arrow carousel-arrow--right" aria-label="Scroll categories right" onClick={() => scroll(1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg></button>
  </div>;
}
