
# The Jazz Experience

A modern, creative community platform for jazz, art, and culture in Los Angeles.

## Features

- Bold, editorial homepage with hero, featured events, creators, and products
- Events page with card layouts and placeholder filters
- Marketplace with product cards and detail page support
- Creators page with artist/vendor profiles in a grid
- Submit page for artist, event, and product submissions
- About/Contact page for mission and collaboration inquiries
- Responsive, premium, urban, and artistic design
- Supabase and Stripe integration ready (see `/src/lib`)
- Built with Next.js, Tailwind CSS, TypeScript

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

- `src/app/` — App Router pages (Home, Events, Marketplace, Creators, Submit, About, Contact)
- `src/components/` — Reusable UI and page components
- `src/lib/` — Supabase and Stripe client setup

## Environment Variables

Create a `.env.local` file and add your Supabase and Stripe keys:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## Customization

Replace placeholder images and content in `/public` and `/src/components/pages` as needed.

---

Built with ❤️ for the LA creative community.
