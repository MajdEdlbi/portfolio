# Personal Portfolio – Majd Aledelbi

My personal portfolio website, built with React and Vite. It presents my experience, certifications, projects, skills and contact details. All content is driven by a single `src/data.json` file, so I can update the site without touching components.

## Features

- Single-page layout with sections for Hero, About, Experience, Certifications, Portfolio, Skills and Contact
- Content in `src/data.json`, separate from the UI components
- Smooth scrolling, scroll animations (AOS) and a skills carousel (react-slick)
- Responsive design with Bootstrap 5 and SCSS
- Downloadable resume

## Tech stack

React 19 · Vite · React Router · SCSS · Bootstrap 5 · AOS · react-slick · ESLint

## Run locally

```bash
git clone https://github.com/MajdEdlbi/portfolio.git
cd portfolio
npm install
npm run dev
```

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint the code |
