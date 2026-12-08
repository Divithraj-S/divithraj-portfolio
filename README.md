# Divithraj S — Developer Portfolio

A cinematic, dark-themed, responsive personal portfolio website for **Divithraj S** — Aspiring Software Developer, Full Stack Developer, and Machine Learning Enthusiast.

---

## Overview

This portfolio presents Divithraj S's engineering profile, technical skills, featured projects, verified internship experience, original certifications gallery, academic timeline, achievements, downloadable resume, and EmailJS-powered contact workflow.

## Technologies

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Contact Form:** EmailJS (`@emailjs/browser`)
- **Typography:** Space Grotesk & Manrope

## Features

- **Cinematic Dark Design System:** Deep obsidian palette (`#080B12`, `#101522`, `#141B2B`) with `#4F8CFF` blue and `#8B5CF6` violet accents, subtle architectural grid, glassmorphism, and ambient lighting.
- **Fixed Responsive Navigation:** Transparent-to-blurred navbar on scroll, active section indicator, smooth scrolling, and animated mobile drawer.
- **Cinematic Hero & About:** Original portrait presentation (`public/assets/images/profile.webp`), rotating role titles, biography, and structured academic/personal cards.
- **Categorized Technical Skills:** Programming Languages, Web Technologies, Database, Tools & Platforms, and Core Concepts.
- **Featured Projects:** PhishGuard AI and Intelligent Invoice Guard with system architecture previews, metrics, detailed modals, GitHub repositories, and live demo links.
- **Internship Experience:** YBI Foundation Data Science and Machine Learning internship with direct original PDF certificate inspection and download.
- **Interactive Certifications Gallery:** Filterable gallery of all 8 original certificate PDFs with an embedded PDF modal viewer, loading/error handling, open-in-new-tab, download, and mobile compatibility guidance.
- **Education Timeline & Achievements:** Vertical timeline for B.Tech IT and Higher Secondary education, programming achievements, and languages.
- **Downloadable Resume:** Direct `Divithraj_S_Resume.pdf` download and in-browser view across Hero, Navbar, About, and Contact sections.
- **Contact Form with EmailJS:** Client-side validation, loading indicator, duplicate submission guard, status feedback, and clear configuration notice.

## Project Structure

```text
divithraj-portfolio/
├── public/
│   ├── favicon.svg
│   ├── resume.pdf
│   └── assets/
│       ├── images/
│       │   └── profile.webp
│       └── certificates/
│           ├── hackerrank-java-basic-2026.pdf
│           ├── infosys-web-design-enhancements-2024.pdf
│           ├── nasscom-acquiring-data-2024.pdf
│           ├── nptel-data-science-for-engineers-2025.pdf
│           ├── nptel-software-testing-2026.pdf
│           ├── oracle-ai-foundations-associate-2025.pdf
│           ├── tcsion-artificial-intelligence-real-world-application-2025.pdf
│           └── ybi-foundation-data-science-machine-learning-internship-2025.pdf
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Achievements.tsx
│   │   ├── CertificateModal.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Internship.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── SectionHeading.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   ├── certificates.ts
│   │   └── portfolio.ts
│   ├── hooks/
│   │   └── useActiveSection.ts
│   ├── lib/
│   │   ├── download.ts
│   │   └── emailjs.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

## EmailJS Configuration

1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Add an Email Service and note your **Service ID**.
3. Create an Email Template using variables such as `{{from_name}}`, `{{from_email}}`, `{{reply_to}}`, `{{subject}}`, and `{{message}}`, and note your **Template ID**.
4. Copy your **Public Key** from EmailJS Account Settings.
5. Create a `.env` file in the project root from `.env.example`:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

> **Note:** Never commit `.env` to version control. `.gitignore` already excludes `.env` and `.env*.local`.

## Production Build

```bash
# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

The production bundle is generated in `dist/`.

## Deployment (GitHub & Vercel)

1. Publish the project repository to GitHub (e.g., via **GitHub Desktop**: File → Add Local Repository → Publish Repository).
2. Log in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository. Vercel automatically detects **Vite** (`npm run build`, output directory `dist`).
4. Under **Environment Variables**, add:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
5. Click **Deploy**.
