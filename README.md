# intenzi.github.io

Personal site and blog, built with Astro. The five existing site pages live in `public/` and are copied to the built site as-is. Blog pages are generated from Markdown files in `src/content/blog/`.

## Run locally

```sh
npm install
npm run dev
```

The dev server prints the local URL. `npm run build` writes the static site to `dist/`, and `npm run preview` serves that build locally.

## Add a post

Create `src/content/blog/<slug>.md`. The file name becomes the post URL: `/blog/<slug>/`.

```md
---
title: My post title
description: One short sentence for lists, search and the RSS feed.
date: 2026-01-15
tags: [notes, dev]
---

Post body goes here.
```

If you delete a post locally, also clear the content store (`rm -rf node_modules/.astro`) or the old page can linger in your local `dist/`; CI always builds fresh.

Fields: `title` and `description` are required. `date` is required. `tags` defaults to an empty list. `draft` defaults to `false`; set `draft: true` to hide a post from the blog, RSS feed and build.

## Deploy

The workflow in `.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to `main`, and can also be run manually from the Actions tab. In the repository settings, Pages must be set to deploy from GitHub Actions (Settings > Pages > Build and deployment > Source: GitHub Actions).

## Comments with giscus

Comments are disabled until both giscus IDs are filled in `src/config.ts`. When both are empty, the comments section is omitted from post pages.

1. Enable Discussions on the GitHub repository (Settings > Features > Discussions).
2. Install the giscus app on the repository (https://github.com/apps/giscus).
3. Create a Discussion category named `Open discussion` (or match whatever category you configure in `src/config.ts`).
4. Open https://giscus.app, enter `Intenzi/intenzi.github.io`, choose the category, and copy the repo ID and category ID.
5. Paste the IDs into `src/config.ts` as `repoId` and `categoryId`. Update `category` if your category name differs from `Comments`.
