'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { CaretLeft, CaretRight, Star, CheckCircle } from '@phosphor-icons/react';
import { reviewsData } from '@/data/reviews';

const AUTO_PLAY_INTERVAL = 8000;
const FADE_OUT_DURATION = 240;
const FADE_IN_DURATION = 480;

export function ReviewsShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidePhase, setSlidePhase] = useState<'idle' | 'exit' | 'enter'>('idle');
  const [isPaused, setIsPaused] = useState(false);
  const isBusy = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const total = reviewsData.length;

  const transitionTo = useCallback(
    (nextIdx: number) => {
      if (isBusy.current || nextIdx === currentIndex) return;
      isBusy.current = true;
      setSlidePhase('exit');

      setTimeout(() => {
        setCurrentIndex(nextIdx);
        setSlidePhase('enter');

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setSlidePhase('idle');
            setTimeout(() => { isBusy.current = false; }, FADE_IN_DURATION);
          });
        });
      }, FADE_OUT_DURATION);
    },
    [currentIndex]
  );

  const nextSlide = useCallback(() => {
    const next = (currentIndex + 1) % total;
    transitionTo(next);
  }, [currentIndex, total, transitionTo]);

  const prevSlide = useCallback(() => {
    const prev = (currentIndex - 1 + total) % total;
    transitionTo(prev);
  }, [currentIndex, total, transitionTo]);

  const goToSlide = useCallback(
    (index: number) => {
      if (index === currentIndex || isBusy.current) return;
      transitionTo(index);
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
      style={{"--review-interval": `${AUTO_PLAY_INTERVAL}ms`} as React.CSSProperties}
      aria-roledescription="carousel"
      aria-label="Traveller Reviews and Testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="container reviews-content-wrapper">
        {/* Section Heading */}
        <div className="reviews-heading-inside">
          <span className="eyebrow reviews-eyebrow">TRAVELLER STORIES</span>
          <h2 className="reviews-title">The experience, <span>in their words.</span></h2>
          <p className="reviews-subtitle">Travel experiences, shared by our travellers.</p>
        </div>

        {/* Central Featured Review Card */}
        <div className="reviews-card-container">
          <article
            className={`review-card phase-${slidePhase}${isPaused ? ' is-paused' : ''}`}
            aria-live="polite"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="review-stories-stack">
              {reviewsData.map((review, index) => (
                <div
                      key={review.id}
                      className="review-content-column"
                      data-active={index === currentIndex}
                      aria-hidden={index !== currentIndex}
                      inert={index !== currentIndex}
                    >
                  <div className="review-text-stage">
                    <h3 className="review-headline">{review.headline.charAt(0) + review.headline.slice(1).toLowerCase()}</h3>
                    <blockquote className="review-body-text">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="review-meta-row">
                    <div className="review-avatar-column">
                      <div className="review-avatar-halo">
                        <div className="review-avatar-ring">
                          <Image key={review.id} src={review.avatar} alt={review.avatarAlt} width={80} height={80} className="review-avatar-img"/>
                        </div>
                      </div>
                    </div>
                    <div className="review-author-info">
                      <div className="review-author-heading">
                        <span className="review-author-name">{review.name}</span>
                        <div className="review-stars-group" aria-label={`${review.rating} out of 5 stars`}>
                          {Array.from({length: 5}).map((_, index) => (
                            <Star key={index} size={15} weight="fill" className="review-star-icon"/>
                          ))}
                        </div>
                      </div>
                      <span className="review-author-role">{review.role}</span>
                      <span className="review-verified-badge">
                        <CheckCircle size={13} weight="fill"/>
                        <span>Verified Journey</span>
                      </span>
                    </div>
                  </div>


                </div>
              ))}
            </div>
          </article>
        </div>
              <div className={`review-footer-row${isPaused ? ' is-paused' : ''}`}>
                <div className="review-nav-arrows">
                  <button type="button" className="review-arrow-btn" onClick={prevSlide} aria-label="Previous review">
                    <CaretLeft size={16} weight="bold"/>
                  </button>
                  <button type="button" className="review-arrow-btn" onClick={nextSlide} aria-label="Next review">
                    <CaretRight size={16} weight="bold"/>
                  </button>
                </div>
                <div className="review-pagination-track" role="tablist" aria-label="Reviews slider controls">
                  {reviewsData.map((review, index) => {
                    const isActive = index === currentIndex;
                    return (
                      <button key={review.id} type="button" role="tab" aria-selected={isActive}
                        aria-label={`Go to review ${index + 1} of ${total}: ${review.name}`}
                        className={`review-pill-indicator ${isActive ? 'is-active' : ''}`}
                        onClick={() => goToSlide(index)}>
                        {isActive && <span key={`progress-${currentIndex}`} className="review-pill-fill"/>}
                      </button>
                    );
                  })}
                </div>
              </div>
      </div>
    </section>
  );
}
