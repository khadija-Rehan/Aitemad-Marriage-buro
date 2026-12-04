'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '@/data/siteData';

const AUTO_DELAY_MS = 6000;

export default function SuccessStoriesSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, AUTO_DELAY_MS);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${current * 100}%)`;
    }
  }, [current]);

  const goPrev = () =>
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const goNext = () =>
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section
      id="success-stories"
      className="testimonials section section-bg"
      aria-labelledby="success-title"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Success Stories</p>
          <h2 id="success-title">
            Hearts United Through <em>Aitemad</em>
          </h2>
        </div>

        <div
          className="testimonials-outer"
          role="region"
          aria-label="Customer testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="testimonials-track-wrap">
            <div
              ref={trackRef}
              className="testimonials-track"
              id="testimonialsTrack"
              onTouchStart={(e) => {
                touchStartX.current = e.changedTouches[0]?.screenX ?? 0;
              }}
              onTouchEnd={(e) => {
                const endX = e.changedTouches[0]?.screenX ?? 0;
                const diff = touchStartX.current - endX;
                if (Math.abs(diff) > 40) {
                  if (diff > 0) goNext();
                  else goPrev();
                }
              }}
            >
              {TESTIMONIALS.map((item) => (
                <article key={item.couple} className="t-card">
                  <blockquote>
                    <p>{item.quote}</p>
                  </blockquote>
                  <div className="t-couple">
                    <div className="t-avatar" aria-hidden="true">
                      <span>{item.initials}</span>
                    </div>
                    <div className="t-couple-info">
                      <strong>{item.couple}</strong>
                      <span>{item.meta}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="t-nav-btn t-prev"
            id="prevTestimonial"
            aria-label="Previous testimonial"
            onClick={goPrev}
          >
            <ChevronLeft size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="t-nav-btn t-next"
            id="nextTestimonial"
            aria-label="Next testimonial"
            onClick={goNext}
          >
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        </div>

        <div
          className="t-dots"
          id="tDots"
          role="tablist"
          aria-label="Testimonial navigation"
        >
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.couple}
              type="button"
              role="tab"
              className={`t-dot${idx === current ? ' active' : ''}`}
              aria-selected={idx === current}
              aria-label={`Testimonial ${idx + 1}: ${item.couple}`}
              onClick={() => setCurrent(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
