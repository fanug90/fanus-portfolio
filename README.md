# Full Stack Software Engineer Portfolio

Premium personal portfolio built with Angular 20+, standalone components, signals, Angular Router, strict TypeScript, and SCSS.

## Features

- Dark, responsive portfolio UI for senior full-stack roles
- Sticky navigation with mobile menu
- Home, About, Skills, Experience, Projects, Certifications, and Contact sections
- Lazy-loaded project case-study pages
- Typed portfolio data service for easy customization
- Angular animations for subtle fade/slide motion
- Reactive contact form with validation
- SEO metadata, Open Graph tags, Twitter card tags, Person structured data, robots.txt, and sitemap.xml
- Placeholder profile image, resume, screenshots, architecture, API, and database sections

## Tech Stack

- Angular 20+
- Standalone components
- Signals
- New Angular control flow syntax
- Angular Router
- Reactive Forms
- SCSS

## Getting Started

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Build

```bash
npm run build
```

The production build is generated in `dist/personal-portfolio`.

## Customize

Update portfolio content in:

```text
src/app/core/services/portfolio-data.service.ts
```

Replace these placeholders:

- `Your Name`
- `hello@example.com`
- GitHub and LinkedIn URLs
- Resume file in `public/assets/placeholders`
- Profile photo in `public/assets/placeholders/profile-placeholder.svg`
- Project descriptions, links, screenshots, architecture notes, API notes, and database notes
- Experience and certification cards
- `https://example.com` in `public/sitemap.xml`, `public/robots.txt`, and `src/index.html`

## Project Structure

```text
src/app
  animations
  core/services
  features
  layout
  models
  pages
  shared/components
```

## Notes

The contact form is frontend-only. Connect it to your preferred backend, serverless function, or email provider when ready.
