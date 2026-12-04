'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '@/data/siteData';

const SAFE_IMG_REGEX = /^\/images\/[\w-]+\.(png|jpg|jpeg|webp)$/i;

export default function GallerySection() {
  const safeItems = GALLERY_ITEMS.filter((item) => SAFE_IMG_REGEX.test(item.src));
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const openerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const closeLightbox = useCallback(() => {
    setActiveIdx((prevIdx) => {
      if (prevIdx !== null) {
        setTimeout(() => openerRefs.current[prevIdx]?.focus(), 0);
      }
      return null;
    });
  }, []);

  const showPrev = useCallback(() => {
    setActiveIdx((prev) =>
      prev === null ? null : (prev - 1 + safeItems.length) % safeItems.length
    );
  }, [safeItems.length]);

  const showNext = useCallback(() => {
    setActiveIdx((prev) =>
      prev === null ? null : (prev + 1) % safeItems.length
    );
  }, [safeItems.length]);

  useEffect(() => {
    if (activeIdx === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIdx, closeLightbox, showPrev, showNext]);

  const activeItem = activeIdx !== null ? safeItems[activeIdx] : null;

  return (
    <>
      <section
        id="gallery"
        className="gallery section"
        aria-labelledby="gallery-title"
      >
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Our Gallery</p>
            <h2 id="gallery-title">
              Celebrated <em>Moments</em>
            </h2>
          </div>

          <div className="gallery-grid" id="galleryGrid" role="list">
            {safeItems.map((item, idx) => (
              <div
                key={`${item.src}-${idx}`}
                className="g-item reveal-up"
                role="listitem"
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <div className="g-overlay">
                  <button
                    ref={(el) => {
                      openerRefs.current[idx] = el;
                    }}
                    type="button"
                    className="g-zoom"
                    aria-label={`View full image: ${item.caption}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <Maximize2 size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        id="lightbox"
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Image viewer"
        hidden={activeItem === null}
      >
        <div
          className="lb-backdrop"
          id="lbBackdrop"
          onClick={closeLightbox}
        />
        <button
          ref={closeBtnRef}
          type="button"
          className="lb-close"
          id="lbClose"
          aria-label="Close image viewer"
          onClick={closeLightbox}
        >
          <X size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="lb-nav lb-prev"
          id="lbPrev"
          aria-label="Previous image"
          onClick={showPrev}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <div className="lb-content">
          {activeItem && (
            <>
              <img
                id="lbImg"
                src={activeItem.src}
                alt={activeItem.caption}
                className="lb-img"
              />
              <p id="lbCaption" className="lb-caption">
                {activeItem.caption}
              </p>
            </>
          )}
        </div>
        <button
          type="button"
          className="lb-nav lb-next"
          id="lbNext"
          aria-label="Next image"
          onClick={showNext}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
