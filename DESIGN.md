# Gridcon design spec

Source of truth: the Claude design, https://claude.ai/artifact/CwA7qyDPDXvrpzURQx2A7d (private to Pete).
Drawn at 1440px wide. Tokens live in `src/lib/styles/global.css`; use the variables, not raw values.

## Look

Editorial building-industry style: big condensed headlines, small mono uppercase labels, hairline rules, one loud orange, deep footer. Square corners everywhere. No shadows or gradients.

## Colour

| Token | Hex | Use |
|---|---|---|
| `--orange` | #FF9900 | Logo block, hero words, photo tags, "Who we build for" band, submit button |
| `--charcoal` | #333333 | All text on light or orange, hero background, Enquire button |
| `--footer` | #242323 | Footer background |
| `--link-hover` | #B85C00 | Link hover on white |
| `--panel` | #EDEBE7 | Project and director panels |
| `--photo-bg` | #D9D5CE | Behind photos while they load |
| `--border` | #CFCBC4 | Pill borders |
| `--muted` | #6B675F | Project meta line |
| `--footer-line` | #55524D | Rule at the top of the footer |
| `--footer-muted` | #B5B1AA | ABN |

Text on orange is charcoal, never white. Never orange text on white. In the footer and on the Enquire button, set your own hover colour (orange works): `--link-hover` is too dark there.

## Type

- **Headings:** Archivo, 68% width, 700, -0.025em. `h1`-`h3` get this automatically; use `.heading` on anything else.
- **Labels:** JetBrains Mono, 12px, uppercase. Use `.label`.
- **Body:** Archivo 400.
- **Logo:** Russo One, logo only.

| Token | Range | Line height | Use |
|---|---|---|---|
| `--text-hero` | 34-150px | 0.9 | Hero words |
| `--text-stat` | 64-120px | 0.9 | Project stat |
| `--text-cta` | 40-80px | 0.95 | Contact heading |
| `--text-list` | 40-72px | 1 | "Who we build for" list |
| `--text-h1` | 32-62px | 1.04 | Intro |
| `--text-h2` | 30-54px | 1.06 | Services heading |
| `--text-h2-sm` | 28-44px | 1.08 | Band and director headings |
| `--text-tag` | 26px | 1.06 | Service photo tags |
| `--text-sm` | 14px | 1.5 | Footer |
| `--text-label` | 12px | 1.5 | Labels |

## Layout

- Full width, no max width. `.container` adds the 12-20px side gutters.
- Section padding: `--section-top` (16px) above, `--section-bottom` (120px) below.
- Space between blocks in a section: `--stack` (40px). Between tiles: `--gap` (10px).
- Anything clickable is at least `--tap` (44px) tall.
- The design wraps with flex and grid. Its one breakpoint is 760px, for the nav.

## Shared pieces

**Section label**

    <p class="label"><span class="square"></span>Gridcon</p>

Orange square by default. For a charcoal one: `style="--square: var(--charcoal)"`.

**Pill** (About link, qualifications, submit button): label type, 1px `--border`, 44px min height, 12px side padding, content left and ↗ right, max width 366px.

**Logo lockup:** the `Logo` component in charcoal on an orange block (10px 14px padding, letters about 20px tall), joined to a charcoal block reading "Concrete / Structures" in white, 13px on two lines.

    import Logo from '#lib/components/Logo.svelte';

## Sections, in page order

### 1. Header
- White, 14px vertical padding, logo lockup left, nav right with 28px gaps.
- Links are labels: Services, Projects, About. Then "Enquire ↗": charcoal block, white text, orange square, 14px side padding.
- Under 760px, hide everything except Enquire.

### 2. Hero (#top)
- Charcoal, full width, min height 860px.
- Video centred at `min(72%, 1040px)` wide, 3:2.
- Over it, full width and vertically centred: **Basements / Slabs / Formwork** in `--text-hero`, orange, spread with `space-between`. Allow clicks through it (`pointer-events: none`).
- "Scroll ↓" label in white, centred, 16px from the bottom.
- The video is vertical (608x1080), so a 3:2 slot crops it to about a third of its height and enlarges it. See "Still to settle".
- `<video autoplay muted loop playsinline poster="/video/hero-poster.jpg">`, with a pause button, and no autoplay under `prefers-reduced-motion`.

### 3. Intro
- Label "Gridcon", then the page's only `h1`, max width 1360px, then an "About ↗" pill linking to #director.
- h1: "Gridcon is a Melbourne concrete structure contractor delivering high-end basements, slabs and formwork for residential and commercial builds. Transparent communication, clean sites and the same dedication to quality — whether it's a boutique home or a mid-scale commercial development."

### 4. Projects (#projects)
- Left, max 366px: 3:4 photo, then name and meta labels (meta in `--muted`).
- Right, fills the rest: `--panel`, min height 620px, 12px padding. Story label at the top (max 460px), stat and its label at the bottom, tabs 01-03 down the right edge (44px squares, active one orange).
- The tabs swap the photo, name, meta, story and stat. Use real buttons with arrow-key support.

| | Meta | Stat | Stat label | Story |
|---|---|---|---|---|
| Elsternwick | Apartments · 5 levels · VIC | 4,500m² | Floor space across five levels of structure | Home to 22 contemporary residences. Gridcon is building all foundations, slabs on ground, suspended slabs, stairs and in-situ columns. |
| Caulfield | Apartments · D&C basement · VIC | 26 | Apartments over a design & construct basement | A three-storey apartment building with a design and construct basement carpark holding 22 resident spaces. |
| Prahran | Residential · Penthouse · VIC | 3+1 | Residences topped by a two-level penthouse | Three expansive residences under a two-level penthouse. Our scope runs from the basement foundations through every suspended slab. |

### 5. Services (#services)
- 1px charcoal rule on top. Label "Services" (charcoal square) left, "Start a project ↗" right.
- h2, max 1300px: "Precision, durability and compliance on every pour. We're timely, easy to work with and accountable to our clients, our crews and our industry — from first set-out to final strip."
- Four 4:5 photos: `repeat(auto-fit, minmax(240px, 1fr))`. Each links to #contact.
- Name sits on the photo, 12px from the top left: `--text-tag`, charcoal on orange, 2px 8px padding.
- Photos: `service-design-construct`, `service-basements`, `service-suspended-slabs`, `service-formwork`.

### 6. Who we build for
- Full-width orange band, 16px top and 100px bottom padding, 120px margin below.
- Left, max 640px, `--text-h2-sm`: "Concrete structures for premium builders and developers — residential, commercial and the projects that are a bit more niche."
- Right, right-aligned list in `--text-list`: Premium Residential, Apartment Buildings, Commercial, D&C Basements.

### 7. Director (#director)
- Two equal halves, min height 640px, stacking when narrow.
- Left: `--panel`, 16px padding, label at the top, text at the bottom. h2 is 28-40px: `clamp(1.75rem, 2.6vw, 2.5rem)`, line height 1.1.
- h2: "Griffen Richards brings over two decades in construction and 11+ years leading a business — delivering high-quality concrete structures with an emphasis on clear communication, clean sites and the highest safety standards."
- Three pills, 6px apart: Diploma, Project Management / Cert III Falsework & Carpentry / Construction Mgmt, Swinburne.
- Right: portrait filling the half.

### 8. Enquiry (#contact)
- 1px charcoal rule on top. Left: label and h2 in `--text-cta`: "Got a project? / Let's talk concrete."
- Right: form grid, `repeat(auto-fit, minmax(240px, 1fr))`, 28px row and 20px column gaps.
- Fields: company name, position, first name, last name, email, phone, enquiry details (full width, 3 rows).
- Label above each field. Inputs: no box, 1px charcoal bottom border, 16px text, 10px vertical padding.
- Submit: orange pill, "Submit enquiry ↗".

### 9. Footer
- `--footer` background, white text, 16px top and 100px bottom padding, 1px `--footer-line` rule.
- Three columns: Acknowledgement of Country, Explore links, Get in touch.
- "Gridcon acknowledges the Traditional Custodians of the land on which we build, and pays respect to Elders past and present."
- Giant orange logo below, 80px gap. `aria-hidden="true"`.
- Email griffen@gridconvic.com.au / phone +61 433 335 444 (`tel:+61433335444`) / 49 Capella Crescent, Moorabbin VIC 3189 / https://www.instagram.com/gridcon_vic/ / ABN 86 689 850 093

## Images

Photos are in `src/lib/assets/photos/`. Import them, and add `@sveltejs/enhanced-img` when you build the first photo section so they get resized. Always write real alt text.

The video and its poster are in `static/video/` and are served as `/video/hero.mp4` and `/video/hero-poster.jpg`.

## Still to settle

- **Hero video:** find landscape footage, or make the slot portrait (about 4:5).
- **Project photos:** none yet for Elsternwick, Caulfield or Prahran. Don't label `project-propped-wall.jpg` as one of them unless it is.
- **Director portrait:** 799px with a circle baked into a dark square. Get the original for a full half-width panel.
- **Form:** needs a handler when you choose a host.
