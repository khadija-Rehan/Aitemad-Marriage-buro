'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Heart, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { HERO_MEDIA_CONFIG, HERO_SLIDES } from '@/data/siteData';

const SLIDE_DELAY_MS = 5500;

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPausedSlider, setIsPausedSlider] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);
  const userStoppedRef = useRef(false);

  const hasVideo = Boolean(HERO_MEDIA_CONFIG.videoSrc);

  useEffect(() => {
    if (hasVideo || isPausedSlider) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DELAY_MS);
    return () => clearInterval(timer);
  }, [hasVideo, isPausedSlider]);

  const tryPlayAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userStoppedRef.current) return;
    audio.volume = isMuted ? 0 : 0.28;
    try {
      await audio.play();
      setIsPlaying(true);
      setAwaitingGesture(false);
    } catch {
      setIsPlaying(false);
      setAwaitingGesture(true);
    }
  }, [isMuted]);

  useEffect(() => {
    tryPlayAudio();

    const unlockOnGesture = () => {
      if (!userStoppedRef.current) {
        tryPlayAudio();
      }
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };

    window.addEventListener('pointerdown', unlockOnGesture, { once: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
  }, [tryPlayAudio]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : 0.28;
    audio.muted = isMuted;
  }, [isMuted]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userStoppedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      setAwaitingGesture(false);
    } else {
      userStoppedRef.current = false;
      try {
        audio.volume = isMuted ? 0 : 0.28;
        await audio.play();
        setIsPlaying(true);
        setAwaitingGesture(false);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    selector: string
  ) => {
    const target = document.querySelector(selector);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="hero-editorial"
      aria-label="Hero — Aitemad Marriage Consultancy"
    >
      {/* Light romantic background music */}
      <audio
        ref={audioRef}
        src={HERO_MEDIA_CONFIG.audioSrc}
        loop
        preload="auto"
        aria-label="Light romantic background music"
      />

      <div className="container hero-split">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            Aitemad Marriage Consultancy &bull; Proprietor: Mr. Rehan
          </p>

          <h1 className="hero-title">
            Best Matchmaking for{' '}
            <em>Trusted Rishtas.</em>
          </h1>

          <p className="hero-subtitle">
            Verified rishtas for boys &amp; girls across all ages — with no age
            barrier. Visit or register with complete trust and privacy.
          </p>

          <div className="hero-buttons">
            <Link href="/register" className="btn btn-maroon">
              <Heart size={15} fill="currentColor" aria-hidden="true" />
              <span>Register Your Bio</span>
            </Link>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="btn btn-outline-maroon"
            >
              <span>WhatsApp / Call</span>
            </a>
          </div>
        </div>

        <div
          className="hero-media-frame"
          onMouseEnter={() => setIsPausedSlider(true)}
          onMouseLeave={() => setIsPausedSlider(false)}
        >
          <div className="hero-arch-border" aria-hidden="true" />
          <div className="hero-arch-inner">
            {hasVideo ? (
              <video
                className="hero-video"
                src={HERO_MEDIA_CONFIG.videoSrc}
                autoPlay
                muted
                loop
                playsInline
                aria-label="Aitemad wedding showcase video"
              />
            ) : (
              HERO_SLIDES.map((slide, idx) => (
                <div
                  key={slide.src}
                  className={`slide${idx === currentSlide ? ' active' : ''}`}
                  aria-hidden={idx !== currentSlide}
                >
                  <img src={slide.src} alt={slide.alt} className="slide-img" />
                </div>
              ))
            )}

            {/* Minimal Music Control Pill tucked cleanly inside frame corner */}
            <div
              className="hero-audio-pill"
              role="region"
              aria-label="Background music controls"
            >
              <button
                type="button"
                className="audio-toggle-btn"
                onClick={togglePlay}
                aria-label={
                  isPlaying ? 'Pause background music' : 'Play background music'
                }
                aria-pressed={isPlaying}
              >
                {isPlaying ? (
                  <Pause size={12} fill="currentColor" aria-hidden="true" />
                ) : (
                  <Play size={12} fill="currentColor" aria-hidden="true" />
                )}
              </button>

              <span className="audio-label">
                {isPlaying
                  ? isMuted
                    ? 'Muted'
                    : 'Music'
                  : awaitingGesture
                  ? 'Play Music'
                  : 'Paused'}
              </span>

              <div
                className={`audio-eq${isPlaying && !isMuted ? ' playing' : ''}`}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </div>

              <button
                type="button"
                className="audio-mute-btn"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                aria-pressed={isMuted}
              >
                {isMuted ? (
                  <VolumeX size={14} aria-hidden="true" />
                ) : (
                  <Volume2 size={14} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {!hasVideo && (
            <div
              className="slider-nav"
              role="tablist"
              aria-label="Slide indicators"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  className={`slider-dot${idx === currentSlide ? ' active' : ''}`}
                  aria-selected={idx === currentSlide}
                  aria-label={`Slide ${idx + 1}: ${slide.caption}`}
                  onClick={() => setCurrentSlide(idx)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
