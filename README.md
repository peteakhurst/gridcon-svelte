# Gridcon Concrete Structures: website rebuild

**Live site: [gridcon-svelte.netlify.app](https://gridcon-svelte.netlify.app)**

A one-page site for Gridcon, a Melbourne concrete structure contractor (basements, suspended slabs, formwork), replacing their Wix site. The art direction takes cues from editorial construction sites like Built Environs: condensed bold type, small mono labels, hairline rules and one loud brand colour, Gridcon's orange.

Built with **SvelteKit 3 + Svelte 5 (runes)**, prerendered to static HTML and deployed on **Netlify**.

## What's in it

- **Hero:** a full-bleed charcoal stage with the three services set huge over looping site footage. The footage is cropped, greyed and dimmed in the file itself (1.1 MB), so no CSS filters run at runtime.
- **Projects:** a WAI-ARIA tabs pattern (arrow keys, Home/End, roving tabindex) that switches photo, story and headline stat for each project.
- **Services, audience band, director and enquiry form:** all built from small, single-purpose components on shared design tokens.
- **Footer:** a wordmark with a clip-path wipe on hover.

## Decisions

**Static by default.** There's nothing dynamic on the page, so everything is prerendered with `adapter-static`. There are no serverless functions or server, and the HTML is fast and cacheable.

**Images.** Every photo goes through `@sveltejs/enhanced-img`, which outputs AVIF/WebP at several widths with explicit `width`/`height` to prevent layout shift, plus `sizes` hints for each layout. A full page load, including scrolling to the bottom, comes to about 2.2 MB, most of it images and the hero video.

**Motion respects the visitor.** The hero video stays paused when `prefers-reduced-motion` is set or the browser asks to save data. It follows that setting live if it changes, and there's always a visible pause/play control. All CSS transitions are disabled under reduced motion too.

**Accessibility.** The page has a skip link, `lang="en-AU"`, landmarks, labelled inputs with `autocomplete`, 44px tap targets, and a two-tone focus ring that shows on white, orange and charcoal. Decorative media is hidden from screen readers. On phones, the mobile menu uses `aria-expanded`, closes on Escape and returns focus to the button.

**One source of truth for business details.** Phone, email, address, ABN and socials live in `src/lib/business.ts`. The footer, the `tel:` link and the schema.org `GeneralContractor` structured data all read from it, so they can't drift apart.

**SEO.** The page has a canonical URL, Open Graph and Twitter card tags with a custom preview image, JSON-LD structured data, a sitemap, and 301 redirects from the old Wix page URLs.

## Project structure

```
src/
  lib/
    business.ts          business details + structured data
    components/          one component per page section
    styles/global.css    design tokens (colour, type scale, spacing) + base styles
    assets/photos/       source photos (optimised at build time)
  routes/
    +layout.svelte       fonts, skip link, header, footer
    +layout.ts           prerender everything
    +page.svelte         page sections + SEO head
static/                  video, preview image, robots.txt, sitemap.xml
DESIGN.md                design system notes
PRODUCT.md               product brief
```

## Running it

Requires Node 22+.

```sh
npm install
npm run dev       # local dev server
npm run check     # type-check
npm run build     # static site in build/
npm run preview   # serve the production build
```

## Status

This is a concept build. The three project photos are Unsplash placeholders until Gridcon supplies its own, and the enquiry form isn't connected to a form handler yet.
