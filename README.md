# Green Landscape Management

![App Preview](https://imgix.cosmicjs.com/3ccda7f0-6a1e-11f1-8dfe-457508ece1b8-autopilot-photo-1507003211169-0a1dd7228f2d-1781681352675.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, fully responsive website for Green Landscape Management, bringing innovative front lawn landscaping ideas to homeowners throughout Whatcom County. Showcasing landscaping services, stunning before & after project galleries, and authentic client testimonials — all powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🌿 **Services Showcase** — Browse lawn care, planting beds, irrigation upgrades, and complete renovations
- 🖼️ **Project Galleries** — Stunning before & after image comparisons for completed projects
- 💬 **Client Testimonials** — Real reviews with star ratings from Whatcom County homeowners
- 🏡 **Beautiful Homepage** — Hero section, featured services, project highlights & testimonials
- 📱 **Fully Responsive** — Looks gorgeous on mobile, tablet, and desktop
- ⚡ **Fast & Optimized** — Server Components, imgix image optimization, and SEO-friendly markup

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a324c77cb5ebdc34732f7a1&clone_repository=6a324d7fcb5ebdc34732f7e0)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Green Landscape Management brings innovative **front lawn landscaping ideas** to homeowners throughout Whatcom County. Whether you need lawn care, planting beds, irrigation upgrades, or complete landscape renovations, our team is committed to delivering beautiful results that exceed expectations."

### Code Generation Prompt

> Build a Next.js application for a website called "Green Landscape Management". The content is managed in Cosmic CMS with the following object types: services, projects, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing `services`, `projects`, and `testimonials` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all services
const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch a single project with related service
const { object: project } = await cosmic.objects
  .findOne({ type: 'projects', slug: 'my-project' })
  .depth(1)
```

## Cosmic CMS Integration

This app reads three object types from your Cosmic bucket:

- **services** — name, description, featured_image, starting_price, featured
- **projects** — title, description, location, before_image, after_image, gallery, related_service
- **testimonials** — client_name, location, quote, rating

All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs) for optimal security and performance.

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository into [Vercel](https://vercel.com)
3. Add environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import the repository into [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add environment variables
5. Deploy

<!-- README_END -->