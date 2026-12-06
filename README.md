# Family website

Responsive homepage built with Next.js App Router, TypeScript, and Tailwind CSS 4. Uses the original Family illustrations, SVG icons, local Mattone headline fonts, and local Montserrat body font.

## Live preview

[View the website](https://family-wallet-site.pages.dev/)

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Validate and build

```sh
npm run typecheck
npm run build
```

The build exports a static site to `out/`. For a production preview, serve that folder with any static web server. To use `next start` instead, remove `output: 'export'` in `next.config.ts` and rebuild.

## Edit

- `app/page.tsx`: homepage sections, navigation, links, articles, and testimonials.
- `app/globals.css`: layout, typography, responsive rules, and design tokens.
- `app/layout.tsx`: local fonts and page metadata.
- `public/`: original supplied design assets.

Desktop composition follows the 1440px reference; mobile stacking follows the 392px reference. The main mobile breakpoint is 768px. Navigation dropdowns, mobile navigation, and carousel controls work without external services.

Article and testimonial text is transcribed from the supplied design as sample content. Portrait assets were not supplied, so testimonial avatars use initials. External destinations use Family’s main website or relevant branded links and should be reviewed before launch; the App Store and individual article URLs were not supplied.

## Design system

See [design.md](design.md) for foundations, atoms, molecules, organisms, page composition, responsive rules, and motion behavior.

## Interaction behavior

The opening fades in navbar → illustration → headline → body → buttons, with 140ms between starts. Below the hero, individual UI details reveal once using a 560ms entrance and 75ms local stagger. Marquees stay visible without scroll-entry effects.

Buttons lift on hover without changing their background. Main buttons fade in a shadow; icon-and-label actions widen their internal gap. Dropdowns and mobile navigation support outside dismissal, Escape, and keyboard focus.

Hero artwork uses independent vector layers over static phone screenshots. Feature illustrations animate selected SVG groups, and spotlight diamonds respond to scrolling. Loops pause automatically offscreen and in hidden tabs. Reduced-motion preferences disable the motion; there are no visible animation pause controls.

Articles use native horizontal scrolling, scroll snap, arrow controls, and left/right keyboard navigation. Reviews loop as a continuous track and also pause on hover or keyboard focus. Decorative review duplicates are hidden from assistive technology; reduced motion leaves a manually scrollable row of original reviews.

## Cloudflare Pages

The project already exports a static site. When importing this repository into Cloudflare Pages, use:

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `out`
- Root directory: repository root

See Cloudflare's [Next.js static export guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/). A Git-connected Pages project can rebuild automatically after pushes to its production branch.
