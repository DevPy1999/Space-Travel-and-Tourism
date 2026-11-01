'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { CaretLeft, CaretRight, Star, CheckCircle } from '@phosphor-icons/react';
import { reviewsData, ReviewItem } from '@/data/reviews';

const AUTO_PLAY_INTERVAL = 5000;

export function ReviewsShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidePhase, setSlidePhase] = useState<'idle' | 'exit' | 'enter'>('idle');
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const isBusy = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const total = reviewsData.length;
  const current: ReviewItem = reviewsData[currentIndex];

  const transitionTo = useCallback(
    (nextIdx: number, dir: 'next' | 'prev') => {
      if (isBusy.current || nextIdx === currentIndex) return;
      isBusy.current = true;
      setSlideDirection(dir);
      setSlidePhase('exit');

      setTimeout(() => {
        setCurrentIndex(nextIdx);
        setSlidePhase('enter');

        requestAnimationFrame(() => {
          setTimeout(() => {
            setSlidePhase('idle');
            isBusy.current = false;
          }, 280);
        });
      }, 180);
    },
    [currentIndex]
  );

  const nextSlide = useCallback(() => {
    const next = (currentIndex + 1) % total;
    transitionTo(next, 'next');
  }, [currentIndex, total, transitionTo]);

  const prevSlide = useCallback(() => {
    const prev = (currentIndex - 1 + total) % total;
    transitionTo(prev, 'prev');
  }, [currentIndex, total, transitionTo]);

  const goToSlide = useCallback(
    (index: number) => {
      if (index === currentIndex || isBusy.current) return;
      const dir = index > currentIndex ? 'next' : 'prev';
      transitionTo(index, dir);
    },
    [currentIndex, transitionTo]
  );

  // Auto-play timer (resets whenever currentIndex or isPaused changes)
  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      nextSlide();
    }, AUTO_PLAY_INTERVAL);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
    }
  };

  // Touch gestures for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="reviews-editorial-section"
      aria-roledescription="carousel"
      aria-label="Traveller Reviews and Testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="container reviews-content-wrapper">
        {/* Section Heading */}
        <div className="reviews-heading-inside">
          <span className="eyebrow reviews-eyebrow">TRAVELLER STORIES</span>
          <h2 className="reviews-title">The experience, in their words.</h2>
          <p className="reviews-subtitle">Real experiences and verified journeys shared by our travellers.</p>
        </div>

        {/* Central Featured Review Card */}
        <div className="reviews-card-container">
          <article
            className={`review-card phase-${slidePhase} dir-${slideDirection}${isPaused ? ' is-paused' : ''}`}
            aria-live="polite"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Left Avatar with Halo */}
            <div className="review-avatar-column">
              <div className="review-avatar-halo">
                <div className="review-avatar-ring">
                  <Image
                    key={current.id}
                    src={current.avatar}
                    alt={current.avatarAlt}
                    width={180}
                    height={180}
                    className="review-avatar-img"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Right Content Column */}
            <div className="review-content-column">
              {/* Top Double Quote Mark */}
              <div className="review-quote-icon-top" aria-hidden="true">
                <svg
                  width="36"
                  height="26"
                  viewBox="0 0 38 28"
                  fill="var(--color-gold)"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M0 28V16.8C0 7.56 5.88 1.4 15.68 0L17.36 4.76C11.76 5.88 8.68 9.24 8.12 14.56H16.8V28H0ZM20.72 28V16.8C20.72 7.56 26.6 1.4 36.4 0L38.08 4.76C32.48 5.88 29.4 9.24 28.84 14.56H37.52V28H20.72Z" />
                </svg>
              </div>

              {/* Reviewer Meta + Star Rating Row */}
              <div className="review-meta-row">
                <div className="review-author-info">
                  <span className="review-author-name">{current.name}</span>
                  <span className="review-author-divider">—</span>
                  <span className="review-author-role">{current.role}</span>
                  <span className="review-verified-badge">
                    <CheckCircle size={13} weight="fill" />
                    <span>Verified Journey</span>
                  </span>
                </div>

                <div
                  className="review-stars-group"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={17}
                      weight="fill"
                      className="review-star-icon"
                    />
                  ))}
                </div>
              </div>

              {/* Text Stage */}
              <div className="review-text-stage">
                <h3 className="review-headline">{current.headline}</h3>
                <blockquote className="review-body-text">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
              </div>

              {/* Footer Row: Pill Pagination Track with Progress + Navigation Arrows */}
              <div className="review-footer-row">
                <div
                  className="review-pagination-track"
                  role="tablist"
                  aria-label="Reviews slider controls"
                >
                  {reviewsData.map((review, idx) => {
                    const isActive = idx === currentIndex;
                    return (
                      <button
                        key={review.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Go to review ${idx + 1} of ${total}: ${review.name}`}
                        className={`review-pill-indicator ${isActive ? 'is-active' : ''}`}
                        onClick={() => goToSlide(idx)}
                      >
                        {isActive && <span key={`progress-${currentIndex}`} className="review-pill-fill" />}
                      </button>
                    );
                  })}
                </div>

                <div className="review-footer-actions">
                  <div className="review-nav-arrows">
                    <button
                      type="button"
                      className="review-arrow-btn"
                      onClick={prevSlide}
                      aria-label="Previous review"
                    >
                      <CaretLeft size={16} weight="bold" />
                    </button>
                    <button
                      type="button"
                      className="review-arrow-btn"
                      onClick={nextSlide}
                      aria-label="Next review"
                    >
                      <CaretRight size={16} weight="bold" />
                    </button>
                  </div>

                  <div className="review-quote-icon-bottom" aria-hidden="true">
                    <svg
                      width="36"
                      height="26"
                      viewBox="0 0 38 28"
                      fill="var(--color-gold)"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M17.36 0V11.2C17.36 20.44 11.48 26.6 1.68 28L0 23.24C5.6 22.12 8.68 18.76 9.24 13.44H0.56V0H17.36ZM38.08 0V11.2C38.08 20.44 32.2 26.6 22.4 28L20.72 23.24C26.32 22.12 29.4 18.76 29.96 13.44H21.28V0H38.08Z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
