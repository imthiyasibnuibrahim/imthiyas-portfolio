# Imthiyas Ibnu Ibrahim — Portfolio

A modern, full-stack personal developer portfolio showcasing my software engineering projects, technical stack, and freelance work. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Sanity CMS** for dynamic content management.

**Live Site:** [imthiyas-portfolio.vercel.app](https://imthiyas-portfolio.vercel.app/)

## Key Features
- **Headless CMS Integration (Sanity):** Manage project case studies, skills, and experience entries dynamically through an embedded Sanity Studio (`sanity.config.ts`) without redeploying code.
- **Type-Safe Full-Stack Architecture:** Built end-to-end with **TypeScript** (`98.6%` of the codebase) and **Next.js** for fast server-side rendering and SEO optimization.
- **Working Contact Pipeline:** Integrated server-side contact form handling for direct recruiter and client inquiries.
- **Responsive Mobile-First UI:** Styled with **Tailwind CSS** (`postcss.config.mjs`) for smooth performance across mobile and desktop viewports.

## Tech Stack
- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS, PostCSS
- **CMS & Content:** Sanity.io (`sanity.cli.ts`, `sanity.config.ts`)
- **Deployment & CI/CD:** Vercel

## Local Setup
```bash
# Clone the repository
git clone https://github.com/imthiyasibnuibrahim/imthiyas-portfolio.git
cd imthiyas-portfolio

# Install dependencies
npm install

# Configure environment variables (.env.local)
# NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
# NEXT_PUBLIC_SANITY_DATASET=production

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Author
**Imthiyas Ibnu Ibrahim** — Final-Year B.Tech CSE, Government Engineering College Palakkad  
[GitHub](https://github.com/imthiyasibnuibrahim) • [Live Portfolio](https://imthiyas-portfolio.vercel.app/)
