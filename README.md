# Ben's Art Website

A static art portfolio, shop, and journal built with Next.js. The site is designed for the cheapest/easiest commerce path: free static hosting plus Stripe Payment Links.

## Run locally

```bash
npm install
npm run dev
```

## Edit the site

- Site name, email, and social links: `lib/site.js`
- Art catalog, prices, images, and checkout URLs: `data/artworks.js`
- Journal posts: `data/posts.js`
- Artwork images: `public/images/`

## Add Stripe checkout links

Create one Stripe Payment Link per artwork or print, then paste the URL into the matching `paymentUrl` field in `data/artworks.js`.

For originals, create a one-of-one product and mark it sold out manually after purchase. For prints, allow quantity selection and configure shipping/tax inside Stripe.

## Deploy cheaply

Recommended first deploy: Cloudflare Pages or Netlify free plan.

Build command:

```bash
npm run build
```

Publish directory:

```bash
out
```

This project uses `output: "export"` in `next.config.mjs`, so it builds to static files.
