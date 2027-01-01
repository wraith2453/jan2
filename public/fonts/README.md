# Whispering Signature Font

Place the licensed font file **Whispering Signature by Letterara** here as:

`public/fonts/WhisperingSignature.woff2`

Vite serves files in `public/` from the site root, so `/fonts/WhisperingSignature.woff2` will load automatically via the `@font-face` rule in `src/styles/global.css`.

> Note: This file was not included when the project was generated, so a graceful cursive/serif fallback is used only when the `.woff2` file is absent. No other font has been silently substituted as the primary `Whispering Signature` declaration.
