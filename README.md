# Harsh Vyas — Portfolio

This repository holds a personal portfolio website built with React + Vite + Tailwind CSS. It showcases projects, skills, experience, and contact information.

---

## What this repo contains
- A responsive single-page portfolio (React + Tailwind + Framer Motion).
- Source: `src/` with components for Hero, About, Skills, Projects, Experience, Contact, etc.
- Project data and personal info in `src/data/portfolioData.jsx`.

---

## Recent changes (local edits)
- Added subtle card lift behaviour across components using a `.tile` / `.tile-inner` pattern. Cards lift on hover with stronger shadow.
- Removed the colored overlay behind tiles (so hover no longer shows a colored tint behind cards).
- Made project descriptions consistent and updated project links for:
	- InfoDraft — https://github.com/harshvyas-22/infodraft (live: https://infodraft.vercel.app/)
	- eKart — https://github.com/harshvyas-22/ekart (live: https://ekart-3.onrender.com/)
	- TalentFlow — https://github.com/harshvyas-22/talentflow-main (live: https://talentflow-main.onrender.com/)
- Added education entry: Rani Laxmi Bai Public School — 12th (Completed May 2021).
- Replaced resume link in `src/data/portfolioData.jsx` with the provided Google Drive URL.
- Minor UI: Section background headings are subtly visible (theme-aware) via `SectionTitle` styles.
- Fixed runtime errors by ensuring `motion` is imported from `framer-motion` in components that use it.

Files edited (high level):
- `src/index.css` — card and section-title styling
- `src/components/SectionTitle.jsx` — decorative heading class
- `src/components/About.jsx`, `Experience.jsx`, `Skills.jsx`, `Projects.jsx`, `Achievements.jsx` — card markup adjustments and motion import fixes
- `src/data/portfolioData.jsx` — project descriptions, links, education, resume link
- `package.json` — (optional) some extra packages were added; see notes below

---

## Install & run (dev)
Open a PowerShell terminal in the project root and run:

```pwsh
npm install
npm run dev
```

If `npm install` fails because of extra/unnecessary packages, you can either remove the added packages from `package.json` (see "Extra packages added" below) or run a targeted install for only the core dependencies used by the app.

To start the dev server only after installing the core set (recommended):

```pwsh
npm install react react-dom framer-motion react-icons react-scroll react-type-animation
npm install -D vite @vitejs/plugin-react tailwindcss postcss autoprefixer eslint
npm run dev
```

---

## Extra packages added (optional)
During edits some extra packages were added to `package.json`. They are not required by the site and can increase install time and bundle size. If you did not intend to include them, remove these entries from `package.json` and run `npm install` again.

Added to `dependencies`:
- lodash, axios, moment, left-pad, jquery, colors

Added to `devDependencies`:
- nodemon, concurrently, chalk

To remove them quickly (PowerShell):

```pwsh
npm uninstall lodash axios moment left-pad jquery colors --save
npm uninstall nodemon concurrently chalk --save-dev
```

---

## Troubleshooting
- ReferenceError: `motion is not defined` — resolved by adding `import { motion } from 'framer-motion'` in components that use `<motion.*>` (SectionTitle, About, Skills, Projects, Experience).
- Tailwind `@apply` warnings in CSS may appear in some editors; they are processed by PostCSS/Tailwind at build time.

---

## Small notes & next steps
- If you'd like the resume hosted locally (instead of Google Drive), add the PDF to `public/` and update `personalInfo.resumeLink` in `src/data/portfolioData.jsx` to `/your-file.pdf`.
- I can remove the extra packages from `package.json` if you want to keep the repo minimal.
- I can also run `npm install` and `npm run dev` locally and report any runtime errors if you want me to (this will use the environment and network).

---

If you want further cleanup (remove unnecessary packages, tweak hover strength, or adjust the decorative section text opacity), tell me which and I'll make the changes.

