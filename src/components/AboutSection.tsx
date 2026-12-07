'use client';

import { ArrowRight, Check } from 'lucide-react';

const HIGHLIGHTS = [
  '100% Verified Profiles',
  'Complete Confidentiality',
  'Dedicated Consultants',
  'Family-First Guidance',
];

export default function AboutSection() {
  const scrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector('#services');
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div className="about-img-col reveal-left">
            <div className="about-img-frame">
              <img
                src="/images/about.png"
                alt="Happy wedding couple smiling together in a beautiful garden"
                loading="lazy"
                width={500}
                height={540}
              />
            </div>
          </div>

          <div className="about-text-col reveal-right">
            <p className="section-eyebrow">About Us</p>

            <h2 id="about-title">
              Finding the Best Rishta with{' '}
              <em>Complete Trust</em>
            </h2>

            <p className="about-lead">
              Led by proprietor <strong>Mr. Rehan</strong>,{' '}
              <strong>Aitemad Marriage Consultancy</strong> helps families find
              compatible, verified rishtas for both boys and girls of all ages
              — never married, divorced, or widowed — with complete honesty and
              confidentiality.
            </p>

            <ul className="about-clean-list">
              {HIGHLIGHTS.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="#services"
              onClick={scrollToServices}
              className="btn btn-maroon"
            >
              <span>Explore Services</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
