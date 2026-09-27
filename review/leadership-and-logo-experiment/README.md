# Leadership and logo experiment

Review branch: `leadership-and-logo-experiment`. Local review: http://localhost:3000/about#mission-and-partners. No merge or push to `main` is part of this experiment.

## What changed

- Replaced the missing leadership portrait with a locally stored Earth illustration, two static orbital lines and a subtle atmospheric glow. Kept the navy identity, existing gold mission plaque and mission wording.
- Changed the mission composition from absolutely positioned, fixed-height elements to a responsive grid. The plaque grows with its text and stacks below the Earth on tablet and mobile.
- Replaced the logo sizing/measurement code with a CSS transform animation. Two equal groups include identical trailing spacing, so translating by exactly half the track width aligns the next first logo with the starting position.
- Fixed image frames reserve space before loading. The local SVG logos load eagerly so the repeated group is ready before it enters view. The loop moves at about 26px/second, with no animation of layout properties or per-logo filters.
- Preserved desktop hover and keyboard-focus pause, added an explicit pause/resume button, and provided a static grid of all brands for reduced motion.

## Original issues

Commit `ef621a2` deleted `public/assets/images/leadership-placeholder-v2.png`, but the About page retained that URL and a white-backed portrait container. The browser confirmed that the referenced image could not load. The new static image import makes a missing replacement asset a build error rather than a silent runtime broken image.

The existing logo animation already used a transform, but its 52-second fixed duration moved a 3,283px group at roughly 63px/second at 1440px. The pending JavaScript changes measured both group positions on resize and forced synchronous layout with `offsetWidth`; the `--partner-duration`, `--partner-translate` and `is-ready` values were not consumed by the CSS, so the intended speed adjustment did not work. Fluid logo dimensions and hover/filter effects added unnecessary variability. The new implementation removes these measurements and effects, fixes the group geometry, and reduces the speed. The old class toggling did not actually control the CSS animation.

The global Next.js configuration disables image optimization. A generated blur-placeholder request failed during the first development check, so the final image uses a compact local WebP without that request.

## Verification and screenshots

Run `node scripts/verify-mission.mjs` against the server on port 3000. To target a different server, set `REVIEW_URL`.

The script checks 1440, 1024, 768, 390 and 320px widths; image decoding; horizontal overflow; plaque text containment and minimum paragraph size; equal group widths; equal internal/seam spacing; and the positions immediately before and after the animation reset. It also samples 120 animation frames, checks for layout work while the strip moves, tests hover/focus/button pause, and verifies reduced motion at desktop, tablet and mobile widths.

- `section-1440.png`, `section-768.png`, `section-390.png`: section review captures. Sticky navigation is hidden only for these cropped captures so it does not cover the section.
- `reduced-motion-390.png`: all logos shown in a static mobile grid.
- `verification.json`: measured browser results from the final run.

These are local Chromium/Edge checks, not measurements on every physical device or browser.

Final production run: passed at all five widths with no broken images, horizontal overflow or runtime/HTTP errors. Motion measured 25.83px/second on desktop and 25.95px/second on mobile. All seam gaps matched normal gaps; the 2ms boundary sample advanced only 0.052px as expected. The 120-frame sample recorded a maximum frame interval of 16.8ms and zero layout operations. Hover, focus, pause/resume and reduced-motion checks passed. Desktop, tablet and mobile captures were visually inspected. `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd run build` and `git diff --check` passed.

## Existing edits and rollback

The branch started from `ef621a2`, the same commit as `main`. Existing uncommitted work in the three affected source files was saved before editing to `tmp/preexisting-leadership-and-logo.patch` (local and git-ignored). The experiment builds on the same area; the snapshot preserves the original work. The full-resolution generated image also remains in `tmp/mission-earth-source.png` and the generation output directory.

After review, merge this feature branch into `main` only when approved. To inspect the original committed site, switch to `main` and restart/rebuild the local server; do not reuse a production build from another branch. The snapshot can restore the pre-existing edits on their original branch if needed.

## Image provenance

Asset: `public/assets/images/mission-earth.webp` (1120 × 1120, 145,382 bytes). Created using the built-in image-generation tool, then resized and encoded as WebP for the website. It is an illustrative generated image, not an authenticated satellite photograph.

Final generation prompt:

> Use case: stylized-concept. Asset type: square website section image for an elegant space travel and tourism website with navy #012147 and muted gold #bc9544 identity. Primary request: a refined, photorealistic Earth seen from orbit, centered full globe occupying about 72 percent of the square, entire silhouette visible with generous space around it. Oceans deep navy, natural muted land and delicate white cloud texture, view of Africa, Europe and Arabian peninsula. Soft sunrise rim light at upper right in pale warm gold, thin blue atmospheric glow, lower left hemisphere in restrained shadow. Background a perfectly clean deep navy #012147 with absolutely no stars. Luxury editorial aesthetic, realistic depth, calm lighting, detailed globe but understated overall. No text, no labels, no logos, no spacecraft, no orbit lines, no lens flare, no busy effects, no border, no watermark. This is the image asset only, not a website mockup.
