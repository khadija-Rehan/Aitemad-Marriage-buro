'use client';

import { useEffect } from 'react';

export default function ScrollRevealProvider() {
  useEffect(() => {
    const targets = document.querySelectorAll(
      '.reveal-up, .reveal-left, .reveal-right'
    );
    if (!targets.length) return;

    const STAGGER = 120;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const parent = el.parentElement;
          const siblings = parent
            ? Array.from(
                parent.querySelectorAll(
                  ':scope > .reveal-up, :scope > .reveal-left, :scope > .reveal-right'
                )
              )
            : [el];
          const idx = Math.max(0, siblings.indexOf(el));

          setTimeout(() => {
            el.classList.add('visible');
          }, idx * STAGGER);

          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return null;
}
