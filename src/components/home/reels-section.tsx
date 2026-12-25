"use client";

import { useRef } from "react";

export type Reel = {
  id: string;
  thumbnail: string;
  title: string;
  href: string;
};

export function ReelsSection({ reels }: { reels: Reel[] }) {
  const rail = useRef<HTMLDivElement>(null);

  function scroll(dir: number) {
    if (!rail.current) return;
    const card = rail.current.firstElementChild as HTMLElement | null;
    if (!card) return;
    rail.current.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  }

  return <div className="reels-wrap">
    <div className="reels-rail" ref={rail}>
      {reels.map(r => (
        <a key={r.id} className="reel-card" href={r.href} target="_blank" rel="noopener noreferrer">
          <div className="reel-thumb">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.thumbnail} alt={r.title} loading="lazy" />
            <div className="reel-play" aria-hidden="true">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="18" fill="rgba(0,0,0,.45)"/><path d="M14 11l12 7-12 7V11z" fill="#fff"/></svg>
            </div>
          </div>
          <span className="reel-title">{r.title}</span>
        </a>
      ))}
    </div>
    <button className="carousel-arrow carousel-arrow--left" aria-label="Scroll reels left" onClick={() => scroll(-1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
    <button className="carousel-arrow carousel-arrow--right" aria-label="Scroll reels right" onClick={() => scroll(1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg></button>
  </div>;
}
