'use client';

import { useEffect, useRef, useState } from 'react';
import { STATS } from '@/data/siteData';

function AnimatedStatNumber({ target }: { target: number }) {
  const [display, setDisplay] = useState(0);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || startedRef.current) return;
        startedRef.current = true;

        const duration = 1800;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.floor(ease * target));
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            setDisplay(target);
          }
        };

        requestAnimationFrame(step);
        observer.unobserve(node);
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={elRef} className="stat-number">
      {display.toLocaleString()}
    </span>
  );
}

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="why-us section-compact"
      aria-labelledby="why-us-title"
    >
      <div className="container">
        <div className="stats-grid" role="list">
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-card reveal-up" role="listitem">
              <div className="stat-num-row">
                <AnimatedStatNumber target={stat.target} />
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
