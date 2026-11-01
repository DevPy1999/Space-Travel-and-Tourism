'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { CaretLeft, CaretRight, Star } from '@phosphor-icons/react';
import { reviewsData, ReviewItem } from '@/data/reviews';

export function ReviewsShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidePhase, setSlidePhase] = useState<'idle' | 'exit' | 'enter'>('idle');
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const isBusy = useRef(false);

  // Touch swipe support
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
          }, 320);
        });
      }, 200);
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

  // Auto-play interval with pause on hover
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 7000);
    return () => clearInterval(timer);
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
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      className="reviews-editorial-section"
      aria-roledescription="carousel"
      aria-label="Traveller Reviews and Testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Editorial Split Background: Navy on the left, Navbar Gold on the right */}
      <div className="reviews-split-backdrop" aria-hidden="true">
        <div className="backdrop-half backdrop-left" />
        <div className="backdrop-half backdrop-right" />
      </div>

      <div className="container reviews-content-wrapper">
        {/* Heading directly inside review section - Clean & Unboxed */}
        <div className="reviews-heading-inside">
          <span className="eyebrow reviews-eyebrow">TRAVELLER STORIES</span>
          <h2 className="reviews-title">The experience, in their words.</h2>
        </div>

        {/* Central Featured Review Card */}
        <div className="reviews-card-container">
          <article
            className={`review-card phase-${slidePhase} dir-${slideDirection}`}
            aria-live="polite"
          >
            {/* Left Accent Pill Bookmark in Unified Gold */}
            <div
              className="review-accent-pill-wrapper"
              aria-hidden="true"
            >
              <svg
                className="review-accent-pill-svg"
                viewBox="0 0 46 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14 6 C6.268 6 0 12.268 0 20 L0 52 C0 59.732 6.268 66 14 66 L22 66 C29.732 66 36 72.268 36 80 L36 200 C36 211.046 27.046 220 16 220 L16 220 C29.255 220 40 209.255 40 196 L40 30 C40 16.745 29.255 6 16 6 Z"
                  fill="var(--color-gold)"
                  opacity="0.95"
                />
                <rect
                  x="6"
                  y="12"
                  width="18"
                  height="196"
                  rx="9"
                  fill="var(--color-gold)"
                />
              </svg>
            </div>

            {/* Left Avatar with Navy Halo & Real Photography */}
            <div className="review-avatar-column">
              <div
                className="review-avatar-halo"
                style={{ backgroundColor: current.haloColor }}
              >
                <div className="review-avatar-ring">
                  <Image
                    key={current.id}
                    src={current.avatar}
                    alt={current.avatarAlt}
                    width={200}
                    height={200}
                    className="review-avatar-img"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Right Content Column */}
            <div className="review-content-column">
              {/* Top Double Quote Mark in Unified Gold */}
              <div className="review-quote-icon-top" aria-hidden="true">
                <svg
                  width="38"
                  height="28"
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
                  <span className="review-author-role">{current.role} · {current.location}</span>
                </div>

                <div
                  className="review-stars-group"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      weight="fill"
                      className="review-star-icon"
                    />
                  ))}
                </div>
              </div>

              {/* Animated Text Body Section */}
              <div className="review-text-stage">
                <h3 className="review-headline">{current.headline}</h3>
                <blockquote className="review-body-text">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
              </div>

              {/* Bottom Row: Pagination Indicator + Controls + Closing Quote */}
              <div className="review-footer-row">
                {/* Modern Pill Pagination Carousel Track */}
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
                      />
                    );
                  })}
                </div>

                {/* Subtle Slide Controls & Closing Quote */}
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

                  {/* Closing Quote Mark in Unified Gold */}
                  <div className="review-quote-icon-bottom" aria-hidden="true">
                    <svg
                      width="38"
                      height="28"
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
