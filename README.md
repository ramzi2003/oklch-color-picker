# OKLCH Color Picker

An interactive web color picker built in **React** and **TypeScript**. Users explore and select colors in the [OKLCH](https://oklch.com) color space (Lightness, Chroma, Hue, and Alpha) with live preview and conversion to standard sRGB.


---

## What it does

| Feature | Description |
|--------|-------------|
| **Four sliders** | Adjust Lightness (L), Chroma (C), Hue (H), and Alpha (A). Each slider uses a gradient that reflects the current color context. |
| **Live preview** | A large swatch updates instantly as sliders move, with a checkerboard background so transparency is visible. |
| **Color input & output** | The current color is shown as copyable `oklch(...)` and `rgb(...)` strings. Users can type or paste either format; valid input updates the sliders. |
| **Out-of-gamut handling** | Many OKLCH colors cannot be displayed exactly on sRGB screens. The app detects this, shows a clear warning, and displays the nearest displayable color. |
| **Shareable URL** | The color is stored in the URL hash (e.g. `#0.627,0.257,29.23,1`). Opening or sharing that link restores the same color; changing the color updates the URL automatically. |

---

## Tech stack

- **React 19** + **TypeScript**
- **Vite** for development and production builds
- **[Culori](https://culorijs.org)** for OKLCH ↔ sRGB conversion, parsing CSS color strings, and gamut checks

### Why Culori?

Color conversion between OKLCH and sRGB involves non-trivial math (gamut mapping, parsing multiple formats). Culori is a well-maintained library built for exactly this. Using it keeps the app reliable and lets the custom code focus on UI, URL state, and user-facing behavior rather than reimplementing color science.

---

## Project structure

```
src/
├── components/     # UI: sliders, preview, inputs, gamut warning
├── hooks/          # Color state and URL sync
└── utils/color.ts  # Formatting, parsing, gamut logic (built on Culori)
```

---

## How to run locally

**Requirements:** Node.js 18+ and npm.

```bash
# Install dependencies
npm install

# Start development server (opens at http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

---

## Example URL

After picking a color, the address bar might look like:

```
http://localhost:5173/#0.627,0.257,29.23,1
```

The four numbers are **L**, **C**, **H**, and **A** (alpha). Anyone with that link sees the same color.

