# Portfolio Website — Design Spec
**Date:** 2026-04-16
**Owner:** Pham Dinh Anh Duy

---

## Overview

Single-page portfolio website for Pham Dinh Anh Duy, a Fresher AI Engineer. Design is a pixel-perfect clone of the provided `template/Dark.png` dark-themed template. Built with Next.js 14 + TypeScript + Tailwind CSS + Framer Motion, deployed on Vercel.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Deploy | Vercel |

---

## Color Palette

| Token | Value | Usage |
|---|---|---|
| `bg-primary` | `#0d0d0d` | Page background |
| `bg-card` | `#1a1a2e` | Section/card background |
| `bg-card-hover` | `#16213e` | Card hover state |
| `accent` | `#00d4aa` | Borders, glows, highlights |
| `text-primary` | `#e2e8f0` | Headings, body |
| `text-muted` | `#94a3b8` | Subtitles, descriptions |

---

## File Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Single page, imports all sections
│   │   ├── layout.tsx        # Metadata, Google Fonts
│   │   └── globals.css       # Base styles, Tailwind directives
│   ├── components/
│   │   ├── Navbar.tsx        # Sticky top nav with smooth scroll
│   │   ├── Hero.tsx          # Name, photo, intro, socials
│   │   ├── About.tsx         # Summary paragraph
│   │   ├── Skills.tsx        # Icon grid of tech skills
│   │   ├── Experience.tsx    # Timeline of internships
│   │   ├── Projects.tsx      # Cards grid with GitHub images
│   │   └── Contact.tsx       # Email, GitHub, LinkedIn blocks
│   ├── data/
│   │   └── portfolio.ts      # All content (CV data as typed objects)
│   └── public/
│       └── avatar.jpg        # Profile photo (extracted from CV PDF)
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Sections

### 1. Navbar
- Sticky top, `backdrop-blur` frosted glass effect
- Logo: `<Duy />` styled as code tag
- Nav links: About · Skills · Experience · Projects · Contact
- Smooth scroll on click

### 2. Hero
- Two-column layout: text left, photo right
- Heading: `Hi, I'm Duy 👋`
- Subtitle: `Fresher AI Engineer`
- Intro paragraph: condensed CV summary (2-3 sentences)
- Social icons row: GitHub, LinkedIn, Email
- Photo: `avatar.jpg` in a rounded frame with cyan glow ring
- Animation: text slides in from left, photo slides in from right on mount

### 3. Skills
- Section heading: *"Curious about me? Here's what I work with:"*
- Icon grid (12 skills): Python, PyTorch, HuggingFace, FastAPI, Docker, PostgreSQL, Git, OpenCV, Scikit-learn, LangChain, Selenium, Apache Airflow
- Each card: icon + label, hover border-glow in accent color
- Scroll-triggered fade-in

### 4. Experience
- Section heading: *"Work Experience"*
- Timeline layout with left accent border
- Two entries:
  1. **Atalink** — Data Engineer Intern · Dec 2025 – Mar 2026
  2. **Hololab** — AI Engineer Intern · Feb 2025 – Apr 2025
- Each entry: company name, role, date range, bullet points from CV
- Scroll-triggered stagger animation

### 5. Projects
- Section heading: *"Some of the interesting projects I've made"*
- 2-column grid of 6 cards
- Each card:
  - Thumbnail: GitHub README preview image via `raw.githubusercontent.com`
  - Title + short description (1-2 sentences)
  - Tech tag badges (accent-colored pills)
  - GitHub link button
- Hover: card lifts (`translateY(-4px)`) + border glow
- Projects (in order):
  1. Vehicle Re-Identification
  2. Vietnamese Face Recognition
  3. STEM Question Answering
  4. Job Recommendation System
  5. Stock Price Analysis & Prediction
  6. Violence Detection

### 6. Contact
- Section heading: *"Want to connect? Reach out here"*
- Three icon blocks centered: Email · GitHub · LinkedIn
- Footer line: email address + phone number
- Same layout as template bottom section

---

## Animations (Framer Motion)

| Component | Animation |
|---|---|
| Hero text | `x: -50 → 0, opacity: 0 → 1` on mount |
| Hero photo | `x: 50 → 0, opacity: 0 → 1` on mount |
| Skill cards | stagger fade-in on scroll (`whileInView`) |
| Experience entries | stagger slide-up on scroll |
| Project cards | stagger fade-in on scroll |
| Card hover | `whileHover: { y: -4 }` |

---

## Data File (`portfolio.ts`)

All content is centralized in `src/data/portfolio.ts` as typed TypeScript objects:
- `personal`: name, title, summary, contacts
- `skills[]`: name, icon, category
- `experience[]`: company, role, period, bullets[]
- `projects[]`: title, description, tech[], githubUrl, imageUrl

---

## Deployment

- Push to GitHub → auto-deploy on Vercel
- `next.config.ts`: add `images.remotePatterns` for `raw.githubusercontent.com`
- No environment variables required

---

## Out of Scope

- Contact form with backend (email sending)
- CMS / admin panel
- Multi-language (EN/VI)
- Blog section
