# Payments and Hosting Setup

## Recommended setup

Use this stack first:

- Hosting: Cloudflare Pages or Netlify
- Payments: Stripe Payment Links
- Site code: this static Next.js project

This avoids Shopify's monthly fee while still letting collectors purchase work through secure Stripe-hosted checkout pages.

## What you need to do

1. Create a Stripe account.
2. Create a Stripe product for each original and print.
3. Create a Payment Link for each product.
4. Turn on shipping address collection for anything you ship.
5. Paste each Payment Link into `data/artworks.js` as `paymentUrl`.
6. Replace the placeholder email in `lib/site.js`.
7. Replace placeholder images in `public/images/` with real artwork photos.
8. Deploy the repo to Cloudflare Pages or Netlify.
9. Connect your domain.

## When to move to Shopify

Move to Shopify if you need a cart, stronger inventory management, discount codes, abandoned checkout recovery, sales channels, gift cards, or print fulfillment apps. The site can still stay custom, but Shopify would become the commerce backend.

## Current tradeoff

Stripe Payment Links are cheaper and simpler, but lighter weight. Shopify costs more each month, but gives you a full store backend.
