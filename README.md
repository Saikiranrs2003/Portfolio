# Saikiran Shinde — Portfolio

A simple, elegant personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion (animations)
- React Icons

## Getting Started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

The production build is output to the `dist/` folder.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), import the repository.
3. Vercel auto-detects the Vite settings (build command `npm run build`, output `dist`) via `vercel.json`.
4. Click Deploy.

## Customize

- **Content**: edit `src/data/data.js` — this single file drives the whole site (profile, skills, projects, education, certifications, achievements).
- **Photo**: replace `public/images/profile.jpg`.
- **Resume**: replace `public/resume.pdf`.
- **Colors**: edit `tailwind.config.js` under `theme.extend.colors`.
- **Sections**: each section lives in its own file in `src/components/`.

## Folder Structure

```
src/
├── components/    Navbar, Hero, About, Skills, Projects, Education, Certifications, Contact, Footer
├── data/          data.js — all portfolio content
├── App.jsx
├── main.jsx
└── index.css
public/
├── images/profile.jpg
├── resume.pdf
├── favicon.svg
├── robots.txt
└── sitemap.xml
```
