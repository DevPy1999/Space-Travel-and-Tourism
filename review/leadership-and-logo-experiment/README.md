# Leadership and logo experiment

Review branch: `leadership-and-logo-experiment`. Local review: http://localhost:3000/about#mission-and-partners. Nothing has been merged or pushed to `main`.

## Current direction

- The globe experiment was rejected and removed from the website.
- The original leadership portrait and gold mission-panel composition is restored.
- The portrait file deleted by commit `ef621a2` is restored at `public/assets/images/leadership-placeholder-v2.png`, so the original section no longer displays a broken-image icon.
- The new logo loop is retained. It uses two equal, fixed-size groups and a transform-only animation at about 26px/second. The groups have equal trailing spacing, so the loop crosses its repeat boundary without a visible gap or jump.
- The logo loop pauses on desktop hover, keyboard focus, or its visible pause button. Reduced-motion users receive a static grid containing every logo.

The portrait remains sample artwork and should be replaced with the approved CEO photograph when supplied.

## Original logo lag

The earlier animation moved a roughly 3,283px group in 52 seconds, approximately 63px/second at desktop size. Pending JavaScript changes also measured group positions during resize, forced layout using `offsetWidth`, and set custom properties that the CSS never consumed. Fluid item geometry and logo hover/filter effects added more visual instability.

The retained implementation removes runtime measurements and per-logo animation effects. Fixed group geometry, identical spacing and a single composited transform provide constant-speed motion without layout changes.

## Verification

Run `node scripts/verify-mission.mjs` against the server on port 3000. To use another server, set `REVIEW_URL`.

It checks 1440, 1024, 768, 390 and 320px widths for image loading, horizontal overflow, mission text containment, equal logo-group widths, equal internal and seam spacing, and the positions immediately before and after the animation reset. It also samples 120 frames, measures layout activity, tests hover/focus/button pause, and verifies reduced-motion behavior.

- `section-1440.png`, `section-768.png`, `section-390.png`: current section captures.
- `reduced-motion-390.png`: static mobile logo grid.
- `verification.json`: measured browser results.

These are local Chromium/Edge checks rather than measurements on every physical device and browser.

## Existing edits and rollback

The branch started from `ef621a2`, the same commit as `main`. Existing uncommitted work in the three affected source files was saved before editing to `tmp/preexisting-leadership-and-logo.patch` (local and git-ignored). The experiment builds on the same area; that snapshot preserves the original work.

Merge this feature branch into `main` only after visual approval. To inspect the committed original independently, switch to `main` and restart or rebuild the local server.
