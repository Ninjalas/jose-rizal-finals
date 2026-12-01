# Design system

## Direction

Combine the supplied components directly as consecutive parts of one long-scroll experience:

- The opening uses `FrescoInterviewTemplate` from `OPENING AND LANDING PAGE`. Preserve its layered sky, cloud motion, image grading, and parallax figures, but show only the hero before entry. A tap zooms directly into the notebook; do not insert an intro or require scrolling first.
- The body uses `BiryaniLegendsTemplate` from `BODY`. It appears immediately after the hero and starts with a closed cover; the first scroll opens it into a two-page spread on wider screens. Preserve its printed-book composition, animated page arrivals, 3D page turns, scroll/swipe/keyboard navigation, chapter tabs, and reduced-motion behavior.

Do not replace either component with a static approximation or rebuild its effects in a separate style system. Keep the hero-to-notebook zoom as the sole authored entrance, then preserve the book's own motion and interactions.

## Palette

Use the supplied component palettes without introducing a third visual system:

- Opening: the Fresco template's `dusk` palette.
- Book: the Biryani template's `parchment` preset.

## Typography

Use the type stacks defined by the templates. Keep their display, script, and body roles intact; do not flatten the cover, book spreads, or controls into a generic system-font layout.

## Composition and materials

- Place the atmospheric landing component first and the animated book component immediately after its single-screen hero.
- Lock page scrolling until entry. During the tap transition, reveal the closed notebook beneath the hero; after entry, restore normal scrolling.
- Replace template-specific food copy and imagery with Rizal-oriented text and clearly identified interpretive artifacts. Preserve the supplied visual systems and motion.
- Use a separate, readable parchment timeline after the book for detailed dated entries; the notebook remains a concise chapter experience.

## Responsive behavior

- Preserve each template's built-in desktop and mobile layouts and interactions.
- Respect `prefers-reduced-motion`; keep all content available without animation.

## Content integrity

- The current populated increment covers 1861–1896 in concise book chapters and a separate, source-linked timeline.
- Treat `WEBSITE_CONCEPT.MD` and the supplied PDFs as working content, not independent verification. Make conflicting dates and unverified claims visible for review.
- Distinguish established facts from interpretation. Link claims to institutional or primary sources where available, and identify translations and editions when quoting.
- Do not equate Simoun directly with Rizal or simplify his position on the 1896 uprising.
- Label `Jose Rizal AI Image.jpg` as AI-generated and not archival wherever it appears. Credit the public-domain `Spoliarium` reproduction to Wikimedia Commons.
