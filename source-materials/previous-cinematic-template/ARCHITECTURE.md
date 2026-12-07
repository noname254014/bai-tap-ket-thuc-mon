# CINEMATIC WEB PRESENTATION — Architecture & Design System

> Technical blueprint only. Slide copy, narrative, and subject matter live in `CONTENT.md`.

## 1. Design intent

Create a browser-native presentation that feels like an experimental editorial / art-direction website rather than a conventional deck.

Visual references from the supplied clip:
- High-contrast red / black / off-white palette.
- Large editorial typography, sparse copy, asymmetrical composition.
- Surreal collage and object-like illustrations.
- Rapid visual chapter changes, glitch accents, hard wipes, layered depth.
- Portrait social-video framing in the reference; the presentation itself should adapt to landscape and portrait screens.

Do not reproduce any exact frame or artwork. Use the visual grammar, not the source assets.

## 2. Runtime and delivery

- Output: `index.html` + `CONTENT.md` + this document.
- Distribution: ZIP folder, fully static.
- Runtime: modern browser, no build step.
- Offline-first: no external fonts, images, or JS required for the demo.
- Main controls: Arrow keys, Space, PageUp/PageDown, click/tap, on-screen controls.
- Optional: fullscreen button, progress bar, slide counter, reduced-motion mode.
- The HTML demo uses CSS-generated abstract visual motifs. Replace those motifs with licensed/user-provided images as needed.

## 3. Recommended technology stack

### Core (implemented in demo)
- HTML5 semantic sections for each slide.
- CSS custom properties for tokens and theme.
- Vanilla JavaScript for slide state, keyboard navigation, progress, and transition orchestration.
- CSS transforms / opacity / clip-path / filters for animation.
- SVG or CSS shapes for scalable abstract art.

### Optional extensions
- `reveal.js` for a mature presentation engine, nested slides, Markdown, notes, export ecosystem.
- `impress.js` when spatial navigation and 3D CSS transforms are central.
- GSAP for choreographed timelines and complex staggered motion.
- Three.js for actual WebGL objects, shaders, particles, or 3D scenes.
- Theatre.js for timeline-driven motion design authoring.
- Lenis only if converting the deck into a long-scrolling editorial experience; it is not required for slide navigation.

Keep optional libraries behind a clear enhancement boundary. Do not add a dependency merely to reproduce a simple CSS transition.

## 4. Information architecture

1. Opening / title — strong visual statement.
2. Chapter divider — one oversized numeral or word.
3. Problem / context — short copy plus visual metaphor.
4. System / framework — structured diagram or layered cards.
5. Process / mechanism — sequential steps, animated line or flow.
6. Outcome / closing — memorable final frame and small credits.

Each slide has one dominant message and one visual focal point. The content is maintained independently in `CONTENT.md`.

## 5. Layout system

- Canvas: 16:9 presentation stage, centered in viewport.
- Safe area: 6–8% horizontal padding; 5–7% vertical.
- Responsive: scale stage to fit viewport; maintain readable type on mobile.
- Grid: asymmetrical 12-column editorial grid; avoid uniform card layouts on every slide.
- Typography: local system sans-serif; title scale uses `clamp()`.
- Text density: title + up to 3 short supporting lines; longer speaker notes belong outside the visual slide.
- Persistent chrome: small section label, slide index, progress line, navigation hint.
- Decorative elements must not compete with the headline.

## 6. Design tokens

```css
:root {
  --ink: #0b0b0d;
  --paper: #f3f0e9;
  --signal: #f3262f;
  --muted: #9a9690;
  --line: rgba(243, 240, 233, .22);
  --stage-ratio: 16 / 9;
  --ease-editorial: cubic-bezier(.76, 0, .24, 1);
  --ease-soft: cubic-bezier(.2, .75, .25, 1);
  --duration-short: 240ms;
  --duration-slide: 760ms;
}
```

Color usage:
- Red is a signal/accent, not a background on every slide.
- Black carries depth and negative space.
- Off-white is the primary reading surface.
- Avoid gradients as default decoration; use only when motivated by the artwork.

## 7. Motion language

### Slide-level transitions
- `wipe`: red or paper panel crosses the stage using `clip-path`.
- `push`: next slide enters from a controlled direction with slight scale.
- `depth`: outgoing slide recedes; incoming slide advances with perspective.
- `cut/glitch`: brief RGB offset and horizontal slices; use sparingly.
- `fade`: quiet transition for dense information.

### Element-level motion
- Headline: reveal by line mask or staggered words.
- Supporting text: opacity + translateY 12–24px.
- Artwork: slow drift, rotate 1–4 degrees, scale 0.96→1.
- Diagram: draw lines first, then reveal nodes.
- Background: subtle parallax from pointer or slide progress; disable on touch/reduced motion.

### Timing rules
- Transition duration: 600–900ms.
- Text stagger: 45–90ms.
- Accent glitch: under 180ms.
- Avoid animating layout properties; prefer transform and opacity.
- One major transition plus one or two micro-motions per slide.

## 8. Interaction model

- Maintain `currentIndex` and `isTransitioning`.
- Reject navigation while a transition is active; release lock on `transitionend` with a timeout fallback.
- Update `aria-hidden`, active slide class, counter, and progress bar together.
- Support keyboard: Left/Right, Up/Down, Space, PageUp/PageDown, Home/End, Escape.
- Click/tap navigation should not block text selection.
- Fullscreen uses the browser Fullscreen API with graceful fallback.
- Respect `prefers-reduced-motion: reduce`; replace long transforms with short fades.
- Provide visible focus styles and adequate contrast.

## 9. Suggested file structure

```text
presentation/
├── index.html             # self-contained presentation demo
├── CONTENT.md             # all presentation copy, separate from design
├── ARCHITECTURE.md        # this technical blueprint
└── README.md              # run and edit instructions
```

For a larger project:

```text
src/
├── engine/
│   ├── navigation.js
│   ├── transitions.js
│   └── accessibility.js
├── styles/
│   ├── tokens.css
│   ├── layout.css
│   └── motion.css
├── visuals/
└── content/
    └── CONTENT.md
```

## 10. Performance and accessibility

- Target 60fps; keep motion on compositor-friendly properties.
- Avoid large autoplay videos and unnecessary WebGL.
- Lazy-load external images if added.
- Provide alt text for meaningful images; mark purely decorative shapes as hidden from assistive technology.
- Ensure the active slide is announced / focusable where appropriate.
- Maintain keyboard operation and reduced-motion support.
- Test at 1366×768, 1920×1080, 390×844, and a short landscape mobile viewport.

## 11. Source research

### Presentation frameworks
- reveal.js — HTML presentation framework; Markdown, Auto-Animate, notes, PDF export and API.
  - https://github.com/hakimel/reveal.js
- impress.js — CSS3 transforms and transitions; spatial presentation model.
  - https://github.com/impress/impress.js

### Motion / visual systems
- GSAP — timeline-oriented animation platform.
  - https://github.com/greensock/GSAP
- Three.js — JavaScript 3D library.
  - https://github.com/mrdoob/three.js
- Theatre.js — motion design editor / timeline for DOM and 3D.
  - https://github.com/theatre-js/theatre
- Lenis — smooth scrolling; optional for scroll-based experiences.
  - https://github.com/darkroomengineering/lenis

### Design resource index
- Web development resources collection:
  https://github.com/bradtraversy/design-resources-for-developers

Research checked: 2026-11-30. Verify current releases and licenses before using optional packages in a production/commercial project.
