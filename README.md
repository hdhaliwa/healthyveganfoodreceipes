# Healthy Food Recipes

A polished static recipe website for browsing healthy meal ideas. The site includes a full-bleed food hero, responsive recipe cards, category filtering, search, saved recipe buttons, a simple meal-planning guide, and kitchen prep tips.

## Live Site

[https://healthy-food-recipes.vercel.app](https://healthy-food-recipes.vercel.app)

## Features

- Responsive HTML, CSS, and JavaScript website
- Recipe search and category filters
- Save recipe buttons using `localStorage`
- Balanced plate planning section
- Vercel-ready static deployment config

## Project Files

- `index.html` - page structure and recipe content
- `styles.css` - visual design and responsive layout
- `script.js` - filtering, search, and saved recipe behavior
- `vercel.json` - Vercel static site settings
- `dev-server.mjs` - small local server for previewing the site

## Run Locally

Use the included Node server:

```bash
node -e "import('./dev-server.mjs')"
```

Then open:

```text
http://127.0.0.1:4173
```

You can also open `index.html` directly in a browser for a quick static preview.
