"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type HeroSlide = {
  image: string;
  mobileImage?: string;
  title: string;
  body: string;
  cta: string;
  href: string;
};

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval>>(null);
  const count = slides.length;

  const goTo = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || count <= 1) return;
    timer.current = setInterval(() => setActive(a => (a + 1) % count), 5000);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [paused, count, active]);

  return <section className="hero-carousel" aria-roledescription="carousel" aria-label="Promotional banners">
    <div className="hero-carousel-track">
      {slides.map((slide, i) => (
        <div key={i} className={`hero-slide${i === active ? " hero-slide--active" : ""}`}>
          <picture className="hero-carousel-img">
            {slide.mobileImage && <source media="(max-width: 740px)" srcSet={slide.mobileImage} />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.image} alt="" fetchPriority={i === 0 ? "high" : "low"} loading={i === 0 ? "eager" : "lazy"} />
          </picture>
          <div className="hero-carousel-overlay">
            <div className="hero-carousel-content">
              <h1>{slide.title}</h1>
              <p>{slide.body}</p>
              <a className="btn" href={slide.href}>{slide.cta} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      ))}
    </div>
    {count > 1 && <>
      <button className="hero-arrow hero-arrow--prev" aria-label="Previous slide" onClick={() => goTo(active - 1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
      <button className="hero-arrow hero-arrow--next" aria-label="Next slide" onClick={() => goTo(active + 1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg></button>
      <div className="hero-dots">
        {slides.map((_, i) => <button key={i} className={`hero-dot${i === active ? " active" : ""}`} aria-label={`Slide ${i + 1}`} onClick={() => goTo(i)} />)}
      </div>
      <button className="hero-pause" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>
        {paused ? "▶" : "❚❚"}
      </button>
    </>}
  </section>;
}
