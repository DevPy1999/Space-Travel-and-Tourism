'use client';

import {useEffect, useRef} from 'react';

export function HomeMotionContainer({children}: {children: React.ReactNode}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Accessibility: Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const root = containerRef.current;
    if (!root) return;

    // Mark container as active for motion (Progressive Enhancement)
    root.classList.add('home-motion-active');

    const cleanups: Array<() => void> = [];

    // 2. HERO ENTRANCE SEQUENCE (Immediate, above the fold)
    const heroCopy = root.querySelector('.hero-copy');
    const heroVisual = root.querySelector('.hero-visual') || root.querySelector('.hero-editorial-canvas');

    if (heroCopy) {
      const eyebrow = heroCopy.querySelector<HTMLElement>('.eyebrow');
      const h1 = heroCopy.querySelector<HTMLElement>('h1');
      const p = heroCopy.querySelector<HTMLElement>('p');
      const actionButtons = heroCopy.querySelectorAll<HTMLElement>('.actions > *');
      const heroNote = heroCopy.querySelector<HTMLElement>('.hero-note');

      // Setup initial motion classes
      if (eyebrow) eyebrow.classList.add('hm-reveal', 'hm-fade-up');
      if (h1) h1.classList.add('hm-reveal', 'hm-fade-up');
      if (p) p.classList.add('hm-reveal', 'hm-fade-up');
      actionButtons.forEach(btn => btn.classList.add('hm-reveal', 'hm-fade-up'));
      if (heroNote) heroNote.classList.add('hm-reveal', 'hm-fade-up');
      if (heroVisual) (heroVisual as HTMLElement).classList.add('hm-reveal', 'hm-scale-up');

      // Sequenced trigger with smooth, elegant delays
      const heroTimer = setTimeout(() => {
        if (eyebrow) {
          eyebrow.style.transitionDelay = '80ms';
          eyebrow.classList.add('is-revealed');
        }
        if (h1) {
          h1.style.transitionDelay = '180ms';
          h1.classList.add('is-revealed');
        }
        if (p) {
          p.style.transitionDelay = '300ms';
          p.classList.add('is-revealed');
        }
        actionButtons.forEach((btn, i) => {
          btn.style.transitionDelay = `${420 + i * 140}ms`;
          btn.classList.add('is-revealed');
        });
        if (heroNote) {
          heroNote.style.transitionDelay = '680ms';
          heroNote.classList.add('is-revealed');
        }
        if (heroVisual) {
          (heroVisual as HTMLElement).style.transitionDelay = '220ms';
          (heroVisual as HTMLElement).classList.add('is-revealed');
        }
      }, 60);

      cleanups.push(() => clearTimeout(heroTimer));
    }

    // 3. SCROLL-TRIGGERED SECTIONS (Single optimized IntersectionObserver)
    const observerCallback: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const target = entry.target as HTMLElement;

        // If target has staggered children
        const staggerSelector = target.dataset.staggerSelector;
        if (staggerSelector) {
          const items = target.querySelectorAll<HTMLElement>(staggerSelector);
          const baseDelay = parseInt(target.dataset.staggerBase || '140', 10);
          const interval = parseInt(target.dataset.staggerInterval || '150', 10);

          items.forEach((item, index) => {
            item.style.transitionDelay = `${baseDelay + index * interval}ms`;
            item.classList.add('is-revealed');
          });
        }

        // Apply dedicated delay if specified on standalone element
        if (target.dataset.revealDelay) {
          target.style.transitionDelay = `${target.dataset.revealDelay}ms`;
        }

        // Reveal the target itself
        target.classList.add('is-revealed');

        // Unobserve once revealed (reveal-once behavior)
        observer.unobserve(target);
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.15,
      rootMargin: '0px 0px -70px 0px',
    });

    // Helper to register an element with reveal animation and intentional delay
    const registerReveal = (
      el: HTMLElement | null,
      effect: 'fade-up' | 'scale-up' | 'fade-left' | 'fade-right' = 'fade-up',
      delay = 140
    ) => {
      if (!el) return;
      el.classList.add('hm-reveal', `hm-${effect}`);
      if (delay > 0) {
        el.dataset.revealDelay = String(delay);
      }
      observer.observe(el);
    };

    // Helper to register a staggered group container with relaxed luxury spacing
    const registerStaggerGroup = (
      container: HTMLElement | null,
      itemSelector: string,
      effect: 'fade-up' | 'scale-up' | 'fade-left' | 'fade-right' = 'fade-up',
      baseDelay = 160,
      interval = 150
    ) => {
      if (!container) return;
      container.dataset.staggerSelector = itemSelector;
      container.dataset.staggerBase = String(baseDelay);
      container.dataset.staggerInterval = String(interval);

      const items = container.querySelectorAll<HTMLElement>(itemSelector);
      items.forEach(item => {
        item.classList.add('hm-reveal', `hm-${effect}`);
      });

      observer.observe(container);
    };

    // The current hero combines the image and copy in a single sliding canvas.
    if (!heroCopy) registerReveal(heroVisual as HTMLElement | null, 'scale-up', 120);

    // The merged planning section uses the same stagger as the package cards.
    registerReveal(root.querySelector('.curated-journey-header'), 'fade-up', 120);
    registerStaggerGroup(root.querySelector('.curated-stages-grid'), '.curated-stage-item', 'fade-up', 160, 140);
    registerReveal(root.querySelector('.curated-journey-footer'), 'fade-up', 180);

    // --- Section 2: Trust Strip ---
    const trustIntro = root.querySelector<HTMLElement>('.trust-strip .trust-intro');
    registerReveal(trustIntro, 'fade-up', 120);
    const trustGrid = root.querySelector<HTMLElement>('.trust-strip .trust-grid');
    registerStaggerGroup(trustGrid, '.trust-card', 'fade-up', 160, 140);

    // --- Section 3: Services Showcase ---
    const serviceHeading = root.querySelector<HTMLElement>('.home-service-section .section-heading');
    registerReveal(serviceHeading, 'fade-up', 120);
    const serviceShowcase = root.querySelector<HTMLElement>('.service-showcase');
    registerStaggerGroup(serviceShowcase, '.service-showcase-card', 'fade-up', 180, 160);

    // --- Section 4: Journey Editorial ---
    const editorialCopy = root.querySelector<HTMLElement>('.journey-editorial-copy');
    registerReveal(editorialCopy, 'fade-left', 140);
    const journeyCollage = root.querySelector<HTMLElement>('.journey-collage');
    registerStaggerGroup(journeyCollage, '.journey-photo', 'scale-up', 200, 180);

    // --- Section 5: Packages Showcase ---
    const packageHeading = root.querySelector<HTMLElement>('.package-showcase .section-heading');
    registerReveal(packageHeading, 'fade-up', 120);
    const packageGrid = root.querySelector<HTMLElement>('.package-showcase .package-grid');
    registerStaggerGroup(packageGrid, '.package-card', 'fade-up', 180, 160);
    const packageFootnote = root.querySelector<HTMLElement>('.package-showcase .section-footnote');
    registerReveal(packageFootnote, 'fade-up', 360);

    // --- Section 6: Offers & Flyers ---
    const offersCopy = root.querySelector<HTMLElement>('.offers-home > div:first-child');
    registerReveal(offersCopy, 'fade-left', 140);
    const offersGrid = root.querySelector<HTMLElement>('.home-flyer-grid');
    registerStaggerGroup(offersGrid, '.offer-card', 'fade-up', 200, 170);

    // --- Section 7: Why Space Travel ---
    const whyFeature = root.querySelector<HTMLElement>('.why-feature');
    registerReveal(whyFeature, 'fade-up', 160);
    const whyPanel = root.querySelector<HTMLElement>('.why-panel');
    if (whyPanel) {
      const whyEyebrow = whyPanel.querySelector<HTMLElement>('.eyebrow');
      const whyHeading = whyPanel.querySelector<HTMLElement>('h2');
      const whyValues = whyPanel.querySelector<HTMLElement>('.values');
      const whyLink = whyPanel.querySelector<HTMLElement>('.text-link');

      registerReveal(whyEyebrow, 'fade-up', 120);
      registerReveal(whyHeading, 'fade-up', 220);
      registerStaggerGroup(whyValues, ':scope > div', 'fade-up', 260, 150);
      registerReveal(whyLink, 'fade-up', 480);
    }

    // --- Section 8: Client Experience ---
    const testimonialsIntro = root.querySelector<HTMLElement>('.testimonials-intro');
    registerReveal(testimonialsIntro, 'fade-up', 120);
    const testimonialFeature = root.querySelector<HTMLElement>('.testimonial-feature');
    registerReveal(testimonialFeature, 'fade-up', 200);
    const testimonialGrid = root.querySelector<HTMLElement>('.testimonial-grid');
    registerStaggerGroup(testimonialGrid, '.testimonial-card', 'fade-up', 280, 130);

    // Animate the outside of the reviews, leaving their internal cross-fades alone.
    registerReveal(root.querySelector('.reviews-heading-inside'), 'fade-up', 120);
    registerReveal(root.querySelector('.reviews-card-container'), 'fade-up', 200);
    registerReveal(root.querySelector('.reviews-content-wrapper > .review-footer-row'), 'fade-up', 260);

    // --- Section 9: Inquiry Panel ---
    const inquiryPanel = root.querySelector<HTMLElement>('.inquiry-panel, .home-contact-panel');
    registerReveal(inquiryPanel, 'scale-up', 180);

    // Disconnect the reveal observer when the page unmounts.
    cleanups.push(() => observer.disconnect());

    // 6. Listen for reduced motion preference changes
    const onPreferenceChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        root.querySelectorAll('.hm-reveal').forEach(el => {
          (el as HTMLElement).style.transitionDelay = '0s';
          el.classList.add('is-revealed');
        });
      }
    };
    mediaQuery.addEventListener('change', onPreferenceChange);
    cleanups.push(() => mediaQuery.removeEventListener('change', onPreferenceChange));

    return () => {
      cleanups.forEach(fn => fn());
      root.classList.remove('home-motion-active');
      root.querySelectorAll<HTMLElement>('.hm-reveal').forEach(el => {
        el.classList.remove('hm-reveal', 'hm-fade-up', 'hm-scale-up', 'hm-fade-left', 'hm-fade-right', 'is-revealed');
        el.style.removeProperty('transition-delay');
        delete el.dataset.revealDelay;
      });
    };
  }, []);

  return (
    <div ref={containerRef} className="homepage-motion-root">
      {children}
    </div>
  );
}
