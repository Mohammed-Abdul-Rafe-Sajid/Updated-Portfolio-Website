# Rafe's Portfolio Website - TODO & Roadmap

This document outlines the current state of implementation for **Mohammed Abdul Rafe Sajid's Portfolio Website**, along with CLI commands and roadmap items.

---

## 🛠️ CLI Commands & Instructions

### Running the Development Server
```bash
npm run dev
```
Starts Vite dev server with hot module replacement (HMR) at `http://localhost:5173`.

### Building for Production
```bash
npm run build
```
Runs TypeScript type check (`tsc -b`) and bundles assets into the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```
Serves the built `dist/` directory locally for pre-deployment testing.

### Linting
```bash
npm run lint
```
Runs `oxlint` to detect potential code quality issues.

---

## ✅ Completed Implementations & Final Refinements

- [x] **Desktop Preservation**: Desktop layout, typography, grid structures, and infinite marquee auto-scroll behavior preserved 100% untouched.
- [x] **Honors & Awards Mobile Auto-Scroll Geometry**:
  - Maintained the 1×3 (Academic & Research) and 2×3 (MUN & Open Mic) multi-card track composition on mobile viewports (375px, 390px, 430px) without collapsing to single 1-column cards.
  - Dynamically scaled card widths (`clamp(195px, 60vw, 265px)`), image aspect ratios, font sizes, and gaps so multiple cards fit side-by-side during auto-scroll.
- [x] **Leadership Page Text Cleanup & Photo Scaling**:
  - VMEDHA Title set to `VMEDHA — Tech for Social Good` (Date: `2025 – 2026`).
  - CBIT MUN Title set to `Secretariat` (Date: `2024 – 2025`).
  - WPC Date set to `2024`.
  - Removed sub-headers, "Featured Leadership Initiative" badge, and duplicate bullet points.
  - Made `Visit Organization →` link a compact text link.
  - Scaled down mobile photo card height (`min-height: 250px` for hero, `180px` for secondary) to prevent vertical stretching.
- [x] **Certifications Link Label**:
  - Updated link text from `Verify →` to `Certificate →`.
- [x] **Mobile Responsiveness & Breakpoint QA**:
  - Validated breakpoints at 1440px, 1280px, 768px, 430px, 390px, and 375px with zero horizontal scrolling or layout corruption.

---

## 📋 Recommended Future Roadmap Items

### 1. Analytics & SEO
- [ ] Create `public/sitemap.xml` and `public/robots.txt` for search engine indexing.

### 2. Deployment & CI/CD
- [ ] Setup GitHub Actions workflow `.github/workflows/deploy.yml` for automatic deployment to Vercel, Netlify, or GitHub Pages.
