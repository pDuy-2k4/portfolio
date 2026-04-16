# Portfolio Website — CLAUDE.md

## Project Overview

Personal portfolio website for **Pham Dinh Anh Duy** (Fresher AI Engineer).
Design is a pixel-perfect clone of `template/Dark.png`.
Full design spec: `docs/superpowers/specs/2026-04-16-portfolio-design.md`

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Deploy:** Vercel

---

## Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── page.tsx        # Single page entry
│   │   ├── layout.tsx      # Metadata + fonts
│   │   └── globals.css
│   ├── components/         # One file per section
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   └── data/
│       └── portfolio.ts    # All CV content as typed objects
├── public/
│   └── avatar.jpg          # Profile photo (extracted from cv/my_cv.pdf)
├── cv/my_cv.pdf            # Source of truth for all content
└── template/Dark.png       # Reference design — match as closely as possible
```

---

## Design Constraints (MUST follow)

- **Background:** `#0d0d0d` (near-black)
- **Card background:** `#1a1a2e`
- **Accent color:** `#00d4aa` (cyan-green) — used for borders, glows, highlights, tags
- **Text primary:** `#e2e8f0`
- **Text muted:** `#94a3b8`
- Single-page layout — no routing, all sections on one page
- Sticky navbar with `backdrop-blur`
- All animations via Framer Motion (`whileInView` for scroll, `whileHover` for cards)

---

## Content Source

All text content comes from `cv/my_cv.pdf`. Do not invent or paraphrase beyond light editing for web format.
Centralize all content in `src/data/portfolio.ts` — components only render, never hardcode strings.

**Key info:**
- Name: Pham Dinh Anh Duy
- Title: Fresher AI Engineer
- Education: UIT — Data Science, GPA 8.36/10, Thesis 9.3/10
- Experience: Atalink (Data Engineer Intern), Hololab (AI Engineer Intern)
- Projects: 6 projects (Vehicle Re-ID, Face Recognition, STEM QA, Job Recommendation, Stock Prediction, Violence Detection)
- Contact: phamdinhanhduy@gmail.com · (+84) 336-626-508 · github.com/PhamDuy204

---

## Project Images

Use GitHub README preview images via:
```
https://raw.githubusercontent.com/PhamDuy204/<repo-name>/main/README.md
```
Or the first image in each repo's README. Configure `next.config.ts` with:
```ts
images: {
  remotePatterns: [{ hostname: 'raw.githubusercontent.com' }]
}
```
Fall back to a styled gradient placeholder card if image is unavailable.

---

## Sections (in order)

1. **Navbar** — sticky, blur, logo `<Duy />`, smooth scroll links
2. **Hero** — 2-col: text+socials left, avatar right, cyan glow on photo
3. **Skills** — icon grid: Python, PyTorch, HuggingFace, FastAPI, Docker, PostgreSQL, Git, OpenCV, Scikit-learn, LangChain, Selenium, Airflow
4. **Experience** — timeline, left accent border, 2 internships
5. **Projects** — 2-col card grid, 6 projects, tech badge pills, GitHub links
6. **Contact** — 3 icon blocks (Email, GitHub, LinkedIn), footer with email+phone

---

## Coding Standards

- TypeScript strict mode — no `any`
- Tailwind only for styling — no inline styles, no CSS modules
- One component per section — keep files focused
- `portfolio.ts` is the single source of truth for content
- Use `next/image` for all images
- Responsive: mobile-first, breakpoints `sm` / `md` / `lg`

---

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build
npm run preview  # Preview production build
```

---

## Deployment

Push to GitHub → Vercel auto-deploys from `main` branch.
No environment variables required.
