# Family website design system

An atomic design reference for the Family wallet landing page.

**Implementation snapshot:** 6 December 2026.

**Scope:** the current marketing website, from visual foundations to page composition. This document does not define the wallet application's interface.

## How to use this document

- **Implemented** describes the source code as audited. Values are CSS pixels unless otherwise stated.
- **Design rule** describes how to preserve the current design when extending it.
- **Recommendation** identifies a future improvement; it has not been implemented as part of this documentation.

The atomic hierarchy is a documentation model. Several molecules and organisms are composed directly in the page rather than exported as reusable React components.

### Contents

1. [Design intent](#1-design-intent)
2. [Foundations](#2-foundations)
3. [Atoms](#3-atoms)
4. [Molecules](#4-molecules)
5. [Organisms](#5-organisms)
6. [Templates and page composition](#6-templates-and-page-composition)
7. [Motion system](#7-motion-system)
8. [Accessibility and interaction](#8-accessibility-and-interaction)
9. [Implementation and asset map](#9-implementation-and-asset-map)
10. [Known gaps and extension rules](#10-known-gaps-and-extension-rules)

## 1. Design intent

Family presents a technical product through approachable language, bold typography, warm surfaces, and expressive characters. Product screenshots explain the wallet; characters and decorative shapes add personality around them.

### Design rules

- Establish hierarchy with type size, weight, space, and contrast before adding decoration.
- Use the bright blue primary action consistently for conversion and onward navigation.
- Pair the heavy display face with lighter, readable body text.
- Keep phone interfaces legible and steady in the hero and split illustrations.
- Give animation a subject and a purpose: a hand waves, a shield expands, or a diamond changes depth.
- Keep text and action surfaces stable during illustration loops. Entrance motion is a separate behavior.
- Preserve generous section spacing and rounded containers across the page.

## 2. Foundations

### 2.1 Color

Only the first three values below are named root color tokens. The remaining names describe their role in the existing implementation; they are not additional CSS variables.

| Role | Value | Current use |
| --- | --- | --- |
| Primary blue / `--blue` | `#00b4ed` | Main buttons, secondary text, interactive accents |
| Ink / `--ink` | `#262625` | Default text, dark buttons, dark sections |
| Warm surface / `--warm` | `#f5f4ef` | Feature copy, banners, review cards |
| Canvas | `#ffffff` | Main page background |
| Warm heading ink | `#190b02` | Hero and spotlight headings |
| Hero body ink | `#291b13` | Hero supporting text |
| Text on dark | `#f7f7f7` | Why Family section |
| Secondary action surface | `#e5f8ff` | Secondary button and carousel controls |
| Media tag surface | `#fcedef` | NFT capability tags |
| Wallet tag surface | `#e2faf1` | Wallet capability tags |
| Wallet tag accent | `#00c785` | Wallet tag text |
| Article interactive surface | `#edf8fb` | Article hover and focus-within |
| Focus outline | `#0085bd` | Keyboard focus |

Illustration assets have their own palette, including `#01b2ff`, `#ffcd6c`, `#d83e3e`, and `#00c978`. These are artwork colors; they should not silently replace interface tokens.

**Design rule:** use semantic interface colors for controls and preserve the supplied palette within illustrations.

### 2.2 Typography

Fonts are loaded locally with `next/font/local` and `display: swap`.

| Role | Font | Implementation |
| --- | --- | --- |
| Display and headings | Mattone | Black 900 and Bold 700 files; `--font-heading` |
| Body and interface | Montserrat variable | `--font-body`; also mapped to Tailwind's sans font |

Headings `h1`, `h2`, and `h3` use weight 900, line-height 1.3, and letter-spacing `.04em`. Body copy uses line-height 1.5 and zero letter-spacing. Footer `h4` elements inherit the body font and use weight 700.

| Style | Desktop default | Tablet, 768–1100px | Mobile, ≤767px |
| --- | --- | --- | --- |
| Hero `h1` | 52 | 40 | 34 |
| Section title | 52 | 40 | 34 |
| Base `h2` | 42 | 32 | 32 |
| Why Family `h2` | 52 | 40 | 34 |
| Base `h3` | 32 | 24 | 32 |
| Article title | 26 | 26, component override | 23 |
| Body default / feature copy | 16 | 16 | 16 |
| Hero supporting text | 20 | 20 | 16 |
| Spotlight supporting text | 20 | 20 | 20 |
| Article excerpt | 20 | 20 | 16 |
| Navigation / button label | 14 | 14 | 14 |
| Article date | 16, weight 600 | 16 | 13 |

The final CTA heading is explicitly 34 on mobile. Pocket body copy is explicitly 16 on mobile, unlike the 20px general banner rule.

**Design rules:**

- Use one `h1` per page; use section `h2` and card `h3` headings according to meaning.
- Keep manual line breaks for intentional desktop compositions only. Existing mobile rules remove many desktop breaks.
- Use balanced wrapping for the Why Family paragraph. Its current 500px maximum copy block supports the intended three-line desktop treatment; line count can change with viewport width and font rendering.
- Blog titles clamp at two lines and excerpts at three. Write copy that still makes sense when truncated.

### 2.3 Spacing

The current site uses explicit component values rather than a complete spacing-token scale.

| Relationship | Implemented value |
| --- | --- |
| Main section separation | 140 desktop; 64 mobile, with section exceptions |
| Features top margin | 64 |
| Section title to content | 72 desktop; generally 32 mobile |
| Feature grid / image-to-copy gap | 20 |
| Split spotlight column gap | 130 desktop; 50 tablet; 16 mobile |
| Feature and review card padding | 20 |
| Banner copy padding | 40 desktop; component-specific mobile values |
| Heading to supporting text | Commonly 22; 20 on mobile |
| Button icon gap | 10 |
| Marquee column / card gap | 16 |

**Recommendation:** if a token scale is introduced, map these existing relationships before consolidating exceptional values. An exact 8px grid is not currently enforced.

### 2.4 Shape, borders, and elevation

| Element | Shape / elevation |
| --- | --- |
| Main content cards and artwork | Usually 26px radius |
| Mobile feature cards | 25px radius |
| Mobile article and review cards | 20px radius |
| Mobile spotlight artwork | 18px radius |
| Capability tags | 16px radius |
| Dropdown panel | 15px radius; `1px solid #eee` |
| Button | 100px radius |
| Carousel control | Circular, 56 × 56 |
| Main button hover shadow | `0 17px 23px -10px #00b4ed66` |
| Dark button hover shadow | Same geometry, `#26262555` |
| Dropdown shadow | `0 8px 25px #0001` |

Button shadows are drawn on a pseudo-element and faded using opacity. Cards generally rely on surface color rather than permanent shadows.

### 2.5 Layout and breakpoints

| Range | Container / behavior |
| --- | --- |
| Desktop default, ≥1101px | Width `calc(100% - 128px)`; maximum 1312px |
| Tablet, 768–1100px | Width `calc(100% - 64px)` |
| Mobile, ≤767px | Width `calc(100% - 32px)` |
| Wide screens, ≥1500px | Hero artwork height capped at 680px |

The navigation switches at 768px. Tablet retains desktop navigation and the three-column feature layout. The hero and Why Family section can extend beyond the constrained content container.

## 3. Atoms

### 3.1 Buttons and action links

`Button` renders an anchor because its current role is navigation. Actual state-changing controls, such as menu toggles and carousel arrows, use `<button>`.

| Variant | API / class | Appearance | Current placement |
| --- | --- | --- | --- |
| Main | Default `Button`, `.button` | Blue fill, white text | Hero download, Check More, all blog Read More buttons, final download |
| Dark main | `dark`, `.button-dark` | Ink fill, white text | Header download |
| Secondary | `secondary`, `.button-demo` | Pale-blue fill, blue text | Hero demo uses this class directly |
| Outline | `outline`, `.button-outline` | Transparent fill, blue border/text | Defined, currently unused in the page |

Default padding is `17px 25px`, with a 14px label at medium weight (500) and 1.5 line-height. Text-only default height is approximately 55px; an icon can make it approximately 56px. Article buttons fill the card's available width. Mobile article buttons use 14px vertical padding.

| State | Implemented behavior |
| --- | --- |
| Rest | Flat fill, no shadow |
| Hover | Lift 2px; background stays unchanged |
| Main / dark hover | Shadow fades in |
| Secondary / outline hover | Lift without shadow |
| Icon-and-label hover | Wrapped label shifts 3px left; direct icon shifts 3px right |
| Press | Return vertically and scale to `.98`, using 100ms |
| Keyboard focus | Global outline; main shadow pseudo-element also becomes visible |

Only labels wrapped in `.button-label` participate in the text separation effect. `Download` and the hero demo use this structure. Text-only blog buttons do not acquire an artificial icon gap.

```tsx
<Button href="/blog/article">Read More</Button>
<Button href="#demo" secondary>Explore the demo</Button>
<Button href="https://family.co" dark>Download</Button>
```

**Design rule:** use one visual variant per button. The current boolean API technically allows conflicting variants; do not combine `dark`, `secondary`, and `outline`.

### 3.2 Links

Body links inherit their context color. Footer and navigation hover states change to primary blue. Social links lift 3px and fade to 75% opacity on hover. Icon-only links require accessible names.

### 3.3 Icons

`Icon` uses local SVG files and marks decorative images `aria-hidden="true"` with empty alternative text.

- Default: 22 × 22.
- Demo play icon: 18 × 18.
- Wallet capability icon and social icons: 20 × 20.
- Mobile menu icon: 48 × 48.
- Carousel arrow SVG: 24 × 24 inside a larger circular button.

**Design rule:** a decorative icon supplements a readable label. An icon-only control needs a name on its interactive parent.

### 3.4 Text, metadata, and rating marks

Reusable visual atoms include display headings, supporting paragraphs, article dates, five-star ratings, and initial avatars. Ratings use warm yellow `#ffce6b`; avatars are 40px circles with `#c2e1df` fill.

### 3.5 Focus and disabled states

Global focus is a 3px `#0085bd` outline with a 5px offset. Carousel controls use 40% opacity and a default cursor when disabled. The main link-button API does not currently implement a disabled state.

## 4. Molecules

### 4.1 Download action

`Download` combines a wrapped label, App Store icon, destination, and main or dark button styling. Keep label and icon within the same hit target.

### 4.2 Navigation dropdown

`NavDropdown` combines a text trigger, 7px chevron, and 180px link panel. Trigger-to-chevron gap is 17px; panel padding is 12px and each link has 10px padding.

Open state exposes `aria-expanded`, makes the panel interactive, fades it in, and removes its 6px upward offset. The chevron rotates. Outside click, focus leaving the group, item selection, and Escape close the panel. Escape restores trigger focus.

### 4.3 Capability tag

A static icon-and-label unit, not a button.

- NFT media tags: pink surface, 16px padding, 10px icon gap, 14px label.
- Wallet tags: green surface/text, 16px padding, 9px icon gap; labels become 16px on mobile.
- Tag groups wrap on desktop where space allows; wallet tags stack on tablet/mobile.

Do not add hover affordances unless tags become actionable.

### 4.4 Feature card

An illustration and a warm copy panel form one feature molecule. Copy contains a heading and paragraph. Both have rounded corners, with a 20px gap.

Desktop uses 443px artwork heights except the Swaps and Self-Custody cards, which use 400px. Those two cards reverse their visual order so copy sits above the artwork. Mobile places artwork above copy for every card and uses responsive aspect ratios.

### 4.5 Blog card

Composition: cropped cover → title → date → excerpt → full-width main button.

- Warm surface and 26px radius.
- Cover is 250px high on desktop, with width `calc(100% - 40px)` and a rounded lower-right corner.
- Copy padding: 20px desktop, 14px mobile.
- Title reserves 73px desktop, 62px mobile.
- Hover or keyboard focus inside changes the card surface to `#edf8fb`.
- The latest intended button variant is **main blue**, not secondary or outline.

### 4.6 Testimonial card

Composition: rating → quotation → author identity → X link. `figure`, `blockquote`, and `figcaption` provide structure. Author details are pushed to the bottom of the card using flex layout.

The active marquee card width is `clamp(300px, 32vw, 424px)`; mobile uses 84vw with a maximum of 360px. These marquee-specific rules override the older generic testimonial widths.

### 4.7 Carousel navigation

Two circular arrow controls sit beside a divider below the article track. Gap is 14px; disabled endpoints are visually muted. The track itself remains scrollable and keyboard focusable.

## 5. Organisms

| Organism | Composition | Responsive behavior |
| --- | --- | --- |
| Navbar | Logo, two dropdowns, X link, dark download action | 96px desktop / 84px mobile; mobile replaces navigation with a toggle and two-column menu |
| Hero | Headline, supporting copy, main + secondary actions, layered artwork | Centered desktop; left-aligned copy and stacked actions on mobile |
| Why Family | Centered copy block + three moving card columns | 700px desktop / 550px tablet; mobile uses the static overview illustration below copy |
| Feature grid | Section title + six feature cards | Three columns with 20px gaps; one column on mobile |
| NFT spotlight | Copy, six media tags, main action, parallax artwork | Two equal columns; mobile artwork appears before copy |
| Wallet spotlight | Parallax artwork, copy, three tags, main action | Mirrored desktop composition; mobile artwork also precedes copy |
| Pocket banner | Copy, main action, illustration in warm container | Split desktop; image above copy on mobile |
| Articles | Section title, horizontal article track, controls | Native horizontal scroll; mobile cards occupy 90% of the track |
| Testimonials | Light title on dark background + continuous review track | Horizontal loop; static scrollable original cards under reduced motion |
| Final CTA | Heading, supporting copy, download action, illustration | Split desktop; copy before artwork on mobile |
| Footer | Brand/social group + three link columns | `3fr 1fr 1fr 1fr` desktop; two columns with a full-width brand row on mobile |

### 5.1 Why Family marquee rules

The left copy block is horizontally and vertically centered within the left half, while its text remains left aligned. Maximum copy width is 500px.

The right side uses three columns, each `clamp(180px, 18vw, 300px)` wide, with 16px gaps. The rightmost column can be partially clipped, matching the intended edge-to-edge composition.

- Left and right columns move bottom to top; middle moves top to bottom.
- Speed is 22 rendered pixels per second; duration is derived from each group's height.
- Each sequence is duplicated and translated by half its complete track height for a seamless loop.
- Background colors must differ between consecutive cards, including last-to-first boundaries.
- Current asset sequences: `[11,13,1,6,8]`, `[7,3,4,9]`, `[12,2,10,14,5]`.
- Initial negative offsets give the columns different starting positions.

### 5.2 Article carousel rules

Desktop article width is `calc((100vw - 128px) / 2.8)`, capped at 464px; tablet uses 40vw. Track side padding aligns with the main container. Mobile uses 16px track padding and gaps.

Controls advance one card width plus the gap using native smooth scrolling and scroll snap. Reduced motion uses immediate scrolling. Arrow keys work when the track itself has focus. React control state only changes when previous/next availability changes.

### 5.3 Testimonial loop rules

The track runs for 70 seconds with linear easing. Duplicate groups support the seam. It pauses when offscreen, in a hidden tab, during pointer hover on suitable devices, and while keyboard focus is inside. Duplicate content is hidden from assistive technology and made inert.

Visible play/pause controls have been removed from the site. Automatic pausing and reduced-motion behavior remain.

## 6. Templates and page composition

### 6.1 Current landing-page order

```text
Navbar
Hero: value proposition and download
Why Family: personality and benefits
Six-feature grid: core capabilities
NFT spotlight: media support
Wallet spotlight: watch-wallet capability
Pocket banner: account-service introduction
Articles: learning and discovery
Testimonials: social proof
Final download CTA
Footer: navigation and company links
```

The hierarchy moves from product promise to capability, education, reassurance, and conversion. Hero and Why Family are wide compositions; the feature and spotlight sections align to the main container. Article tracks extend horizontally while their headings and controls retain container alignment.

### 6.2 Building another section

1. Choose the closest organism: feature grid, split spotlight, banner, or horizontal track.
2. Reuse its type hierarchy, container, surface, radius, and spacing relationships.
3. Establish the mobile reading order explicitly; desktop alternation must not create an accidental mobile order.
4. Add one clear primary action when the section needs navigation.
5. Register individual reveal targets and their local stagger group if they are new patterns.
6. Keep continuously animated illustration parts separate from reveal wrappers.

Do not copy a full page section just to obtain its colors or spacing. Start with the atoms and molecules that it composes.

## 7. Motion system

There are four distinct motion layers: opening entrance, scroll entrance, control feedback, and illustrative motion.

### 7.1 Shared timing tokens

| Token | Value | Purpose |
| --- | --- | --- |
| `--motion-duration` | 180ms | Hover and small feedback |
| `--menu-duration` | 220ms | Dropdown and mobile menu |
| `--press-duration` | 100ms | Button press |
| `--scroll-reveal-duration` | 560ms | Detail entrances |
| `--motion-stagger` | 75ms | Delay between local details |
| `--motion-easing` | `cubic-bezier(.22, 1, .36, 1)` | Responsive interaction easing |
| `--reveal-easing` | `cubic-bezier(.4, 0, .2, 1)` | Standard entrance easing |

### 7.2 Opening entrance

The opening order is deliberately different from the document's visual order:

| Part | Delay | Upward entrance distance |
| --- | --- | --- |
| Navbar | 0ms | 10px |
| Illustration | 140ms | 24px |
| Headline | 280ms | 18px |
| Supporting body | 420ms | 16px |
| Action group | 560ms | 14px |

Each runs for 560ms, fading from zero to full opacity while translating to its final position. Starts overlap; the sequence finishes at about 1120ms. CSS starts the entrance before hydration. Focus inside an entering group makes it immediately available.

This happens on each fresh page render/load. It is not currently stored as a once-per-user or once-per-session preference. Hero details are excluded from the scroll-reveal observer to avoid competing entrances.

### 7.3 Scroll entrances

`PageMotion` targets component details rather than their enclosing feature cards, article cards, or copy sections.

- Targets include headings, paragraphs, artwork, individual tags, dates, action links, carousel controls, and footer links.
- Details are grouped locally by card, spotlight, tag group, banner, or footer group.
- Order follows measured top-to-bottom positioning, then left-to-right for nearby rows.
- Delay is `min(localIndex, 5) × 75ms`; maximum delay is 375ms.
- Most details travel 28px. Feature, spotlight, Pocket, and final artwork travel 36px.
- Only details initially below the viewport by at least 24px are hidden for entrance. Already-visible content stays readable.
- Observer trigger uses threshold 0 and a bottom root margin of −32px.
- Each target reveals once per mount and is then unobserved. Animation classes are removed on completion.
- Keyboard focus reveals its target immediately. Reduced motion reveals all pending details.

**Design rule:** do not hide a parent and separately stagger its children. That obscures the stagger and combines unnecessary animations. Both the Why Family marquee and review marquee are excluded from scroll entrances. They remain visible in their natural positions; only their continuous track movement runs. Section headings and supporting copy retain their own staggered reveals.

### 7.4 Hero illustration

The current renderer uses a static SVG base and **19 cropped vector image layers**. The original `Hero.svg` is the source artwork. Phone screenshots and character bodies remain in the base; small independent layers animate above it.

| Detail | Loop / behavior |
| --- | --- |
| Hands | 3.8s; approximately 18–24° waves with short rests |
| Stars | 3.6s; ±9° rotation, `.94–1.12` scale, gentle vertical movement |
| Heart | 3.2s; paired pulse up to `1.12` scale |
| Gear | 16s; full linear rotation |
| Coin | 4.4s; −7° to 9° tilt with vertical drift |
| Arrows | 3.8s; directional drift |
| Dots | 4.5s; vertical drift |
| Eyes | 6.5s; brief blink |

Individual layer origins, positions, directions, and offsets come from the manifest. Preserve shoulder pivots so hands stay attached. Artwork swaps from the complete PNG fallback only after the base and every vector layer have loaded. Motion stops offscreen or in hidden tabs. Layer promotion hints apply while the hero is active.

### 7.5 Feature illustrations

| Card | Current animation contract |
| --- | --- |
| Send & Receive | Phone and screen move together, up to 6 SVG units; 6s loop |
| Decentralized Swaps | Phone rises up to 5 units and tilts `.6°`; 7s loop |
| Full NFT Support | 6.8s coordinated hand raise, 10-unit tile lift, short ±1–1.6° tile wobble; character bob and blink |
| Maximum Privacy | Body stays still; shield scales `.96–1.04`; meteors move diagonally from `(-14,-24)` to `(4,7)` with staggered offsets; 4.8s loop |
| Self-Custody | Body stays still; arm, key, and four accent strokes share one shoulder-pivot group; 6.6s wave, accents vary opacity |
| WalletConnect Enabled | Phone and screen rise together; 6.6s loop |

SVG units scale with the rendered illustration. Do not interpret them as fixed screen pixels at every viewport size. Some supplied SVGs contain embedded bitmap phone screenshots; using an SVG extension does not make those screens editable vector artwork.

### 7.6 Spotlight parallax

The NFT spotlight has five diamond layers; the wallet spotlight has seven. Phone screenshots and backgrounds stay fixed.

Movement follows normalized scroll progress, clamped to `[-1,1]`, based on the illustration's center relative to the viewport center. Each diamond has its own signed X/Y depth. Strength is 2.4 on desktop/tablet and 1.2 on mobile. Larger foreground diamonds move farther than background diamonds.

Updates use native SVG `translate(x y)` attributes. A captured passive document scroll listener covers scrolling containers; `requestAnimationFrame` limits updates to one pending frame. The observer uses a 160px preload margin. There is no continuously running JavaScript parallax loop while the page is idle.

### 7.7 Motion extension rules

- Prefer transform and opacity over layout-changing properties for entrances and control feedback.
- Group attached pieces under a common pivot: phone plus screen, or hand plus held object and accents.
- Use linear motion for seamless marquees; use eased motion for gestures and entrances.
- Keep opening delay, reveal delay, and illustration phase offsets separate.
- Recheck overflow and loop seams when changing amplitudes.
- Do not claim an FPS improvement from duration changes alone. Frame delivery requires profiling; the current documentation does not certify a measured frame rate.

## 8. Accessibility and interaction

### Implemented

- Skip link appears on focus and targets the main content.
- Menus expose expanded state, keep closed content inert, and respond to Escape/outside interaction.
- Icon-only navigation and carousel controls have accessible names.
- Buttons retain visible keyboard focus; article cards indicate focus within.
- Carousels support keyboard navigation and disabled endpoints.
- Decorative duplicate review cards are hidden and inert.
- Reduced motion disables CSS loops, transitions, opening entrances, and scroll entrances; JavaScript also suppresses parallax movement and smooth carousel motion.
- Static fallbacks remain if enhanced illustration loading fails.

### Review items; not accessibility certification

Calculated solid-color contrast ratios are approximately 2.40:1 for white on primary blue, 2.19:1 for primary blue on the secondary surface, and 2.02:1 for green text on wallet tag green. These deserve review before treating the palette as suitable for all text sizes and contexts. The current ink/warm pairing is approximately 13.75:1.

Visible pause controls were intentionally removed. Reduced-motion support and automatic pausing do not establish that every continuous animation meets every accessibility requirement. Review moving-content behavior before making a conformance claim.

## 9. Implementation and asset map

Paths below are relative to the website source root.

| Location | Responsibility |
| --- | --- |
| `app/layout.tsx` | Local fonts, global stylesheet, metadata |
| `app/globals.css` | Visual styles, tokens, responsive behavior, shared motion |
| `app/page.tsx` | Atoms composed inline, content arrays, section order, mobile navigation |
| `app/interactions.tsx` | `PageMotion`, `NavDropdown`, `Carousel`, `WhyMarquee`, `FeatureArt`, `ParallaxArtwork`, `HeroArtwork` |
| `public/fonts/` | Mattone and Montserrat font files |
| `public/icons/` | Logo, capability icons, social and action icons |
| `public/images/Hero.svg` | Original hero source |
| `public/images/hero-layers/base.svg` | Static hero composition |
| `public/images/hero-layers/manifest.json` | Cropped moving-layer placement and gesture parameters |
| `public/images/hero-layers/*.svg` | Independent moving hero vectors |
| `public/images/Components on 2nd Section/` | Numbered Why Family card assets |
| `public/images/Card Images on 3rd Section/` | Original feature illustration SVGs |
| `public/images/animated-features/` | Enhanced feature SVGs with internal animation styles |
| `public/images/Half Split Layout Images/` | Original spotlight SVGs |
| `public/images/parallax-spotlights/` | Spotlight SVGs with individual diamond groups |
| `public/images/*.png` | Static illustrations, blog covers, and enhancement fallbacks |

Next.js uses static export and unoptimized images in the current configuration. Enhanced SVGs load from local public assets; no runtime animation library is required.

**Design rule:** retain original artwork. Make derived assets traceable, and update the manifest, cropping, pivot, and source recipe together when regenerating layers. A file named `Hero-animated.svg` also exists from the earlier approach; it is not the renderer currently used by `HeroArtwork`.

## 10. Known gaps and extension rules

### Implemented inconsistencies and unfinished content

- The outline button is defined but unused. Secondary buttons still use the historical class name `.button-demo`.
- Many values are component literals rather than semantic tokens. This includes surface variants, radii, and spacing.
- A desktop `details/summary` dropdown styling block remains, while active navigation uses `NavDropdown` and a button trigger.
- Generic testimonial and hero SVG styles include rules superseded by the current marquee/layer renderers. Read the complete cascade before reusing them.
- Mobile feature spacing includes exceptional extra margins on Self-Custody and WalletConnect cards.
- Download, article, and several resource actions currently share generic `https://family.co` destinations. They are not distinct article routes or a direct App Store URL.
- The hero demo action scrolls to features; it does not open a separate demo.
- Blog data includes the title typo “Everything You Need to Known About The Merge.” Article `<time>` elements currently lack machine-readable `dateTime` values.
- Static artwork alternatives often use asset names. More purpose-specific descriptions would improve their editorial quality.

### Recommendations, not implemented changes

1. Introduce semantic color, space, radius, and type tokens without changing the current visual values first.
2. Replace boolean button variants with a single typed variant if the component API grows.
3. Use a shared tag and card API when another page needs these patterns; avoid premature abstraction for one-off sections.
4. Review text contrast and motion accessibility, then document approved combinations and exceptions.
5. Replace placeholder destinations and check action labels against actual behavior.
6. Store complete asset-generation recipes alongside the project before making automated regeneration part of the workflow.
7. Profile scroll, entrances, and loops on representative devices using a production build. Check frame delivery and paint work, not just animation duration.

### Change acceptance checklist

- The correct atom variant and current typography hierarchy are used.
- Desktop, tablet, and mobile reading order and gutters remain intentional.
- Long labels and copy wrap without clipping controls or losing meaning.
- Hover, press, keyboard focus, menu dismissal, and disabled endpoints still work.
- New details have a local stagger group; reveal parents do not hide their animated children.
- Attached illustration pieces stay aligned, and marquee seams preserve spacing and color order.
- Reduced-motion behavior and loading fallbacks remain usable.
- Documentation is updated with the implementation rather than describing abandoned variants.
