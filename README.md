# A Little World for Ridhi

An interactive, mobile-first birthday storybook built with React, Vite, HTML5, CSS3, and inline SVG illustrations — no photographs, external GIFs, stock images, or large animation libraries.

Typography uses **Cormorant Garamond** (loaded via Google Fonts in `index.html`).

## Flow

1. **Opening** — `"hey cutie"` fade-in/fade-out, then tap anywhere to continue.
2. **Birthday Candle** — interactive flame that extinguishes with smoke (`"Make a wish, birthday girl ♡"`).
3. **The Letter** — storybook purple sky with an animated envelope revealing the full birthday letter.
4. **The Poem** — distinct storybook purple sky composition with gradual stanza reveals.
5. **Final Message** — quiet solid muted-purple closing screen.

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Editing Personal Content

- `src/data/letter.js` — letter paragraphs
- `src/data/poem.js` — poem title, stanzas, and final greeting
