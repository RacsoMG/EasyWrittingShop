# EasyWritingShop

Professional research and academic writing services for college, undergraduate, and postgraduate students.

## Overview

EasyWritingShop provides high-quality analytical and investigative research support across various fields, including economics, medicine, and psychology. Our team of experts is dedicated to supporting your academic success through rigorous methodology and comprehensive insights.

## Key Services

- **Research Papers**: In-depth analytical papers across all academic fields.
- **Thesis & Dissertation Support**: Comprehensive guidance from proposal to final submission.
- **Data Analysis**: Statistical interpretation using advanced tools (SPSS, R, Python).
- **Academic Editing**: Professional proofreading to meet the highest standards.

## Technology Stack

- **Frontend**: React, Vite, Tailwind CSS
- **UI Components**: Radix UI, Lucide Icons, Framer Motion
- **State Management**: React Query (TanStack Query)
- **Styling**: Tailwind CSS with custom animations

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4.  Open your browser and navigate to:
 👉 http://localhost:5173
## Project Structure

- `src/components`: Reusable UI components.
- `src/pages`: Application pages (Home, Services, Projects, Contact).
- `src/lib/local-data.js`: Static site content (services, projects, team). No database, no accounts.
- `src/lib/contact-form.js`: Contact form validation and delivery to the company inbox.
- `src/pages/Privacy.jsx`: Privacy policy.
- `public/`: Favicon, app icons, web manifest, social preview image.

## Deployment (Vercel)

Import the repository in Vercel; `vercel.json` already sets the build, the SPA fallback,
security headers (CSP, HSTS, ...) and long-term caching for hashed assets.

- **Site URL:** canonical links, Open Graph tags, `robots.txt` and `sitemap.xml` use Vercel's
  production domain automatically. After adding a custom domain, set the environment variable
  `SITE_URL=https://your-domain.com` and redeploy.
- **Local check of production headers:** `npm run build && npm run preview` serves the same CSP.
  If you add a third-party script, image host or API, extend the CSP in `vercel.json`.

## Contact Form

The site is fully static and anonymous: no database, no user accounts. Contact submissions are
validated in the browser (every field is required) and relayed by [FormSubmit](https://formsubmit.co)
to `paretso@yahoo.com`.

- **One-time activation:** the first submission sends an activation email to the inbox. Messages
  are delivered only after its link is clicked.
- **Hide the address (optional):** after activation FormSubmit offers a random alias. Set
  `VITE_CONTACT_ENDPOINT=https://formsubmit.co/ajax/<alias>` at build time to use it.

## License

Copyright © 2026 EasyWritingShop. All rights reserved.
