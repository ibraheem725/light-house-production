# Architecture & Design

## Design movement
Cinematic editorial minimalism: an opening-film experience translated into a web interface.

## Core principles
- Let imagery and typography carry the emotional weight.
- Use the lighthouse beam as a recurring navigation and focus motif.
- Keep the interface quiet, sharp and premium; avoid card-grid SaaS patterns.
- Make every motion purposeful and reversible under reduced-motion preferences.

## Color philosophy
Ink and charcoal create the dark-room conditions; warm white carries the story; silver gives the interface a professional edge; champagne gold is reserved for beam light, focus and conversion moments.

## Layout paradigm
A scroll-led sequence of editorial chapters: full-bleed hero, staggered service bands, a filtered portfolio strip, then a long-form inquiry close. Alignment is asymmetric and camera-like rather than centered-dashboard.

## Signature elements
1. CSS-built lighthouse tower + rotating beam in the hero.
2. Fine vertical chapter index and gold progress line.
3. Image frames with grain, masks and large serif captions.

## Interaction philosophy
Interactions should feel like camera moves: reveal, focus, drift, and settle. Hover previews use slow scale and tint changes; form feedback is immediate and calm.

## Animation
GSAP controls hero reveal, split-like text sequencing, scroll progress and beam rotation. CSS handles ambient particles and grain. Reduced motion collapses the system to opacity and static light.

## Typography
Cormorant Garamond for display/editorial headlines; Manrope for navigation, labels, body and forms. Headline scale uses clamp() and preserves readable line lengths.

## Brand essence
A human-led production house in Islamabad for brands, events and meaningful moments; different because it treats every commission as visual storytelling. Personality: cinematic, exacting, warm.

## Brand voice
Headlines are concise and declarative. CTAs feel like invitations, not sales prompts. Example lines: “Every frame has a story.” “Bring us the moment before it happens.”

## Wordmark & logo
Until the supplied logo arrives, use a typographic lockup with a vertical beam mark: a narrow line rising from a square lens glyph beside the wordmark. Replace the mark in one component when the real logo is supplied.

## Signature brand color
Champagne gold #C8A979, used sparingly as a beam, underline and focus state.

## Technical architecture
React + TypeScript + Vite starter, with reusable data arrays for services and portfolio items. A small Express `/api/inquiry` endpoint accepts validated JSON and returns a success receipt; it can later be replaced by a notification or CRM integration. Remote image URLs are temporary editorial placeholders and are labeled in the source data.
