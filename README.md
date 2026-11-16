# Space Travel and Tourism — design prototype

Local stakeholder-review prototype built with Next.js App Router, React, TypeScript, Tailwind CSS, custom CSS tokens, selective Radix primitives and Phosphor icons. No deployment or production integrations.

## Run

Requires Node.js 20.9+ and pnpm. From this directory:

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. For production-mode local review, stop the development server first, then run `pnpm build` and `pnpm start`.

```sh
pnpm lint
pnpm typecheck
pnpm build
```

Focused browser check: with the server running on port 3000 and Microsoft Edge installed, run `node scripts/smoke.mjs`. It checks all 16 concrete routes, saves screenshots to `review/`, and verifies responsive overflow, loaded images and key interactions. It uses synthetic form values only.

## Local development environment

This project uses Node.js and pnpm. All application and development dependencies
are declared in `package.json` and pinned in `pnpm-lock.yaml`.

The local Node.js runtime and pnpm are installed under `.tools/`. New VS Code
terminals use them automatically. In an external Bash terminal, run:

```sh
export PATH="$PWD/.tools/node/bin:$PATH"
pnpm dev
```

An optional Python environment is available in `.venv/`, including pip:

```sh
source .venv/bin/activate
```

There are no Python source files or required Python packages in this project.
The Python environment is separate from the Node.js application dependencies.

VS Code extension recommendations are in `.vscode/extensions.json`: ESLint,
Tailwind CSS IntelliSense, Playwright, Python and Pylance. TypeScript, JavaScript,
HTML, CSS and debugging support are built into VS Code. Open Extensions and
search `@recommended` to install any recommendations that are missing.

## Routes

- `/`
- `/services`
- `/services/flights`
- `/services/hotels`
- `/services/visa-assistance`
- `/services/passport-renewal`
- `/packages`
- `/packages/istanbul-city-escape`
- `/packages/dubai-family-break`
- `/packages/kuala-lumpur-discovery`
- `/offers`
- `/offers/space-travel-services`
- `/offers/saudi-national-day-sample`
- `/about`
- `/contact`
- `/privacy-policy`
- `/terms-and-conditions`

Unknown service, package and offer slugs render a not-found page. Travel Packages service cards link directly to `/packages`.

## Implementation

`src/data/content.ts` holds typed service, package and offer records. `src/components/ui.tsx` provides shared navigation, cards, filters, forms, FAQ and Radix dialogs/menus. App Router page files own their respective content. Global tokens and responsive styles are in `src/app/globals.css`.

## Major design decisions

- Warm neutrals carry the layout, indigo marks primary actions, navy anchors trust and the footer, and accessible gold now appears as structural rails, edge planes, oversized chapter numerals and image accents. Gold remains out of paragraph text.
- The homepage uses a 38/62 editorial composition and a restrained photo collage to give the travel experience more atmosphere without turning every component into an image tile. Its services, packages and offers remain previews.
- Shared templates keep service, package and offer detail pages consistent without mixing their full content.
- The original logo is rendered from the supplied PDF with its colours and proportions intact. It is accompanied by a separate typographic company name.
- Manrope is served locally with `next/font/local`; the CSS provides Arabic/Urdu family fallbacks, logical spacing, expandable controls and directional-arrow rules.
- Radix supplies keyboard interaction, focus containment and Escape dismissal for menus/dialogs. Native labelled selects and disclosure elements provide filter and FAQ behaviour.

## Assumptions and content decisions

- The execution prompt's explicit Next.js requirement takes precedence over the earlier brief's optional Vite suggestion. The work stays local as requested.
- All package destinations, names, prices, dates and itineraries are labelled examples. Prices use a sample per-person, shared-room basis and require confirmation.
- The supplied Space Travel service flyer is included as **Company Flyer** artwork and the Qatar flyer remains marked **Sample Promotion**, with unconfirmed validity. The Qatar artwork's original claims are not endorsed by the website.
- WhatsApp buttons open an editable message composer and then continue to `+92 309 7609121` using the typed message.
- The office address is shown on the Services and Contact pages: Prince Faisal Bin Fahd Road, 8219, Madinat Al Umal, Al Khobar 34441, Saudi Arabia. The visible map panel links to Google Maps for the exact address.
- Telephone, email and official registration fields remain pending unless supplied by the client. Licence and commercial-registration numbers remain “To be provided”.
- Arabic and Urdu choices demonstrate selector interaction only. English remains the actual document language; reviewed translations and locale routing are deferred. Full Arabic/Urdu linguistic and RTL visual review remains production work.
- The contact form demonstrates browser validation and a success state. It has no submission endpoint, tracking, storage or outgoing messages.
- Legal pages contain explicitly marked draft layout/prototype information, not final legal wording.
- The About page keeps its original navy-and-gold leadership/mission composition, with the missing sample portrait restored, and uses a gentle, seamless airline logo loop. The mission wording is proposed copy pending client approval. See [the feature review guide](review/leadership-and-logo-experiment/README.md) for responsive captures, verification and rollback notes.
- The airline carousel uses original-colour logo assets for 12 regional and international brands. Logo display is a prototype network reference and must not be treated as confirmation of a commercial partnership.

## Known limitations

No booking, payments, customer accounts, live availability, backend, database or CMS. Destination images are illustrative, not a promise of included attractions. Final business copy, contact details, hours, registrations, approved flyer validity, testimonial approvals and legal text need client approval. Original flyer text is raster artwork: zoom improves readability but it is not a fully accessible HTML transcription. The browser checks are focused smoke verification, not a full accessibility audit.

## Image sources

Downloaded for consistent local previews; free Unsplash assets at time of selection under https://unsplash.com/license:

- Istanbul: Engin Akyurt — https://unsplash.com/photos/a-bridge-over-water-Ja4a59mFmPo
- Dubai: Farhang Ahmed — https://unsplash.com/photos/city-skyline-across-body-of-water-during-daytime-Ym3-44yrgfA
- Kuala Lumpur: Izuddin Helmi Adnan — https://unsplash.com/photos/twin-tower-malaysia-1e71PSox7m8
- Aircraft-window traveller: Tim Gouw — https://unsplash.com/photos/person-looking-outside-of-airplane-window-i_QHBBASbhw
- Passport and boarding pass: CardMapr.nl — https://unsplash.com/photos/a-passport-and-a-boarding-pass-are-on-a-bag-LVA3S6isNYQ
- Warm hotel room: Jazmin Wong — https://unsplash.com/photos/cozy-hotel-bedroom-with-a-large-bed-and-warm-lighting-TFXCpP5V3Ds
- Hero airplane: Spencer Plouzek — https://unsplash.com/photos/airplane-wing-flying-over-clouds-aHPoUBaY0A4
- Hero resort: Omar — https://unsplash.com/photos/tropical-resort-with-beach-and-clear-blue-sky-r02TJbjch7I
- Hero mountain: Rafael Peier — https://unsplash.com/photos/sunlit-alpine-peaks-reflecting-in-a-tranquil-mountain-lake-wfCntnk7hpA
- Services terminal: Kelvin Zyteng — https://unsplash.com/photos/people-walking-through-a-grand-modern-airport-terminal-6J5Vj8MGHd0
- Guidance airport: kychan — https://unsplash.com/photos/people-walking-and-sitting-inside-the-airport-CCFO0O_LTSY
- Service flight: Sevcan Alkan — https://unsplash.com/photos/airplane-on-the-runway-at-an-airport-XIIemdIapJs
- Service hotel: Skyler Gerald — https://unsplash.com/photos/bed-near-window-with-curtain-SfnBN_eiLTs
- Visa assistance: JONGIL AN — https://unsplash.com/photos/a-man-signs-paperwork-at-a-reception-desk-a_tjKFcI7tc
- About passports: Spencer Davis — https://unsplash.com/photos/person-holding-passports-0QcSnCM0aMc
- Packages resort: Jayde Keroi — https://unsplash.com/photos/tropical-beach-resort-with-palm-trees-and-blue-water-j7xbp0rgcgI
- Offers Dubai skyline: Kevin Gyovai — https://unsplash.com/photos/dubais-skyline-illuminated-at-night-with-burj-khalifa-lRCWtOEPwiY
- Contact Saudi waterfront: BLUE ART — https://unsplash.com/photos/a-body-of-water-with-a-city-in-the-background-Exgujwx_mJY
- Why travel map: Alexei Maridashvili — https://unsplash.com/photos/a-map-sitting-on-top-of-a-piece-of-luggage-o5GyxzEoBTU
- Logo: supplied `Space Travel Logo.pdf`, rasterized without recolouring.
- Company flyers: supplied `WhatsApp Image 2026-09-25 at 4.11.30 PM.jpeg`, preserved as company artwork.
- Qatar flyer: supplied `sample flyer.jpeg`, preserved as sample artwork.
- Airline marks: original-colour SVG assets sourced through the Iconify catalog from the `thesvg-color` and `cbi` logo collections; trademarks remain the property of their respective owners.

## Testimonials

The homepage includes three sample testimonial stories so stakeholder review sees the finished design. Each card is labelled **Sample review · Prototype copy**. Replace them with customer feedback that Space Travel has verified and has permission to publish before launch.

## Stakeholder review

Review the homepage on desktop and mobile first, then Services, Visa Assistance, Offers, the flyer viewer and Contact. Confirm brand balance, readability, service hierarchy, package/offer prominence, map placement and inquiry placement. Resolve placeholder content after the design direction is approved. Stop at design review; no production or deployment work is included.

## Verification status — 16 November 2026

- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm build`: passed after the visual revision; all required pages generated successfully.
- All 16 concrete routes returned HTTP 200 in the browser.
- Eight priority pages were captured at 1440px, 768px and 390px after the visual revision. Image loading and horizontal-overflow checks passed at these sizes.
- The homepage and Services page received visual inspection at desktop and mobile sizes after the revision.
- The browser run reached all requested interaction steps: mobile navigation, language menu, FAQ, context-aware WhatsApp preview, package and offer filters, flyer zoom/Escape, and form validation/success.
- The development-browser run reported hydration warnings at its final assertion because the earlier test helper changed lazy-image attributes before hydration and screenshots temporarily changed caret styling. The helper was corrected to scroll lazy images into view without mutating them.
- The final production-browser rerun was declined. The production build and route generation passed, but the corrected smoke script has not been rerun against that build.
- `review/` contains the latest responsive development captures. Use the running production preview as the authoritative review surface.
