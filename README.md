# A Little World for Ridhi

An interactive, mobile-first birthday storybook built with React, Vite, HTML5, CSS3, and inline SVG illustrations — no photographs, external GIFs, stock images, or large animation libraries.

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

## Signature Font (`Whispering Signature`)

Place the font file at:

```
public/fonts/WhisperingSignature.woff2
```

It is loaded via `@font-face` in `src/styles/global.css`.

## Editing Personal Content

All editable content is kept separate from component code:

- `src/data/letter.js` — Scene 6 letter paragraphs
- `src/data/poem.js` — Scene 7 poem title, stanzas, and final greeting
- `src/data/memories.js` — Scene 5 scrapbook card titles, dates, and editable placeholders

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial birthday website for Ridhi"
git branch -M main
git remote add origin https://github.com/wraith2453/jan2.git
git push -u origin main
```
