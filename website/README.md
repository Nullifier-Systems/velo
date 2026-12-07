# Velo Documentation Site

This directory contains the Docusaurus-based documentation website for Velo.

## Local Development

```bash
cd website
npm install
npm start
```

This command starts a local development server and opens a browser window. Most changes are reflected live without restarting the server.

## Build

```bash
npm run build
```

This command generates static content into the `build` directory that can be served using any static hosting service.

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel` from this directory
3. Follow prompts to deploy

Or connect GitHub repo to Vercel dashboard for automatic deployments.

### Manual Hosting

After running `npm run build`, upload the `build/` directory to any static host:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Azure Static Web Apps

## Structure

```
website/
├── docs/           # Markdown documentation files
├── src/            # Custom React components
├── static/         # Static assets (images, files)
├── docusaurus.config.ts  # Site configuration
├── sidebars.ts     # Sidebar navigation structure
└── package.json    # Dependencies
```

## Adding Documentation

1. Create markdown file in `docs/`
2. Add to `sidebars.ts` navigation
3. Use frontmatter for metadata:

```markdown
---
sidebar_position: 1
title: Page Title
---

# Content here
```

## Localization

To add Spanish translations:

```bash
npm run write-translations -- --locale es
```

Then translate files in `i18n/es/`.

## Learn More

- [Docusaurus Documentation](https://docusaurus.io/)
- [Markdown Features](https://docusaurus.io/docs/markdown-features)
- [Deployment Guide](https://docusaurus.io/docs/deployment)
