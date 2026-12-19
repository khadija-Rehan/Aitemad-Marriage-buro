'use client';

import Link from 'next/link';
import {
  ChevronRight,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';

export default function Footer() {
  const year = new Date().getFullYear();

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <a
                href="#home"
                onClick={(e) => handleAnchor(e, '#home')}
                className="footer-logo"
                aria-label="Aitemad Marriage Consultancy"
              >
                <BrandLogo theme="dark" />
              </a>
              <p className="footer-desc">
                Aitemad Marriage Consultancy (Proprietor: Mr. Rehan) — Helping
                families find trusted, compatible rishtas for boys and girls of
                all ages.
              </p>
              <div className="footer-socials">
                <a
                  href="https://wa.me/923224055073"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-wa-link"
                  aria-label="WhatsApp Aitemad Marriage Consultancy on 0322 4055073"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>WhatsApp: 0322 4055073</span>
                </a>
              </div>
            </div>

            <div className="footer-links-col">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <a href="#home" onClick={(e) => handleAnchor(e, '#home')}>
                    <ChevronRight size={13} aria-hidden="true" /> Home
                  </a>
                </li>
                <li>
                  <a href="#about" onClick={(e) => handleAnchor(e, '#about')}>
                    <ChevronRight size={13} aria-hidden="true" /> About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                  >
                    <ChevronRight size={13} aria-hidden="true" /> Services
                  </a>
                </li>
                <li>
                  <a
                    href="#profiles"
                    onClick={(e) => handleAnchor(e, '#profiles')}
                  >
                    <ChevronRight size={13} aria-hidden="true" /> Rishta
                    Profiles
                  </a>
                </li>
                <li>
                  <a
                    href="#success-stories"
                    onClick={(e) => handleAnchor(e, '#success-stories')}
                  >
                    <ChevronRight size={13} aria-hidden="true" /> Success
                    Stories
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    onClick={(e) => handleAnchor(e, '#gallery')}
                  >
                    <ChevronRight size={13} aria-hidden="true" /> Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => handleAnchor(e, '#contact')}
                  >
                    <ChevronRight size={13} aria-hidden="true" /> WhatsApp &amp;
                    Call
                  </a>
                </li>
                <li>
                  <Link href="/register">
                    <ChevronRight size={13} aria-hidden="true" /> Register Bio
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard">
                    <ChevronRight size={13} aria-hidden="true" /> Manager Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div className="footer-links-col">
              <h4>Our Services</h4>
              <ul>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                  >
                    <ChevronRight size={13} aria-hidden="true" /> Verified
                    Rishtas
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                  >
                    <ChevronRight size={13} aria-hidden="true" /> Dedicated
                    Matchmaking
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                  >
                    <ChevronRight size={13} aria-hidden="true" /> Family
                    Meetings
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                  >
                    <ChevronRight size={13} aria-hidden="true" /> Privacy &amp;
                    Trust
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                  >
                    <ChevronRight size={13} aria-hidden="true" /> Overseas
                    Proposals
                  </a>
                </li>
                <li>
                  <Link href="/register">
                    <ChevronRight size={13} aria-hidden="true" /> Bio
                    Registration
                  </Link>
                </li>
              </ul>
            </div>

            <div className="footer-contact-col">
              <h4>Contact Us</h4>
              <div className="fc-item">
                <Phone size={15} aria-hidden="true" />
                <div>
                  <a href="tel:+923224055073" style={{ display: 'block' }}>
                    0322 4055073
                  </a>
                  <a href="tel:+923004705957" style={{ display: 'block' }}>
                    0300 4705957
                  </a>
                </div>
              </div>
              <div className="fc-item">
                <Mail size={15} aria-hidden="true" />
                <a href="mailto:rehanmultiline@gmail.com">
                  rehanmultiline@gmail.com
                </a>
              </div>
              <div className="fc-item">
                <MapPin size={15} aria-hidden="true" />
                <address>
                  Main Boulevard Nasheman-e-Iqbal,
                  <br />
                  Opposite Wapda Town, Lahore
                  <br />
                  Railway Plaza, Garhi Shahu, Lahore
                </address>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            &copy; <span id="footerYear">{year}</span> Aitemad Marriage Consultancy.
            All rights reserved.
          </p>
          <p>
            Made with <Heart size={14} fill="currentColor" aria-hidden="true" />{' '}
            for lasting love
          </p>
        </div>
      </div>
    </footer>
  );
}
