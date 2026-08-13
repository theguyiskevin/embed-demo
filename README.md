# Embed Demo — Sharing Components Between Next.js & Webflow

This project demonstrates how to maintain shared UI components (navbar, footer) in a single Next.js codebase and embed them into external sites like Webflow.

## How it works

```
components/
  Navbar.tsx      ← shared component (inline styles, no CSS imports)
  Footer.tsx      ← shared component

embed/
  shared-ui.tsx   ← entry point that mounts components into <div> placeholders

vite.embed.config.ts  ← builds embed/shared-ui.tsx into a single IIFE bundle
```

**The Next.js app** imports the components directly — standard React usage.

**External sites (Webflow, etc.)** load the embed bundle via a `<script>` tag.
The script looks for `<div id="shared-navbar">` and `<div id="shared-footer">`
on the page and mounts the React components into them.

## Pages

| Route | What it shows |
|-------|---------------|
| `/` | The Next.js "app" using components **natively** (green badge) |
| `/webflow-sim` | A plain HTML page simulating Webflow, loading components via the **embed script** (purple badge) |

## Running locally

```bash
npm install
npm run dev
```

This builds the embed bundle first, then starts the dev server.

## Build

```bash
npm run build
```

Runs `build:embeds` (Vite → `public/embeds/shared-ui.js`) then `next build`.

## Deploying to Netlify or Cloudflare Pages

**Netlify:**
- Build command: `npm run build`
- Publish directory: `.next`  (use the `@netlify/plugin-nextjs` plugin)

**Cloudflare Pages:**
- Build command: `npm run build`
- Framework preset: Next.js

The embed bundle at `/embeds/shared-ui.js` is served as a static file from `public/`.

## Using with a real Webflow site

In Webflow's **Site Settings → Custom Code**, add to the **Head Code**:

```html
<div id="shared-navbar"></div>
<script src="https://your-deployed-app.com/embeds/shared-ui.js"></script>
```

And in the **Footer Code**:

```html
<div id="shared-footer"></div>
<script src="https://your-deployed-app.com/embeds/shared-ui.js"></script>
```

(The script is safe to load twice — it only mounts into elements that exist.)
# embed-demo
