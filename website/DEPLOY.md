# Deploying Velo Documentation to Vercel

This guide walks through deploying the Docusaurus documentation site to Vercel.

## Prerequisites

- GitHub repository with push access
- Vercel account (free tier works)
- Node.js 20+ installed locally

## Option 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Connect Repository

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New" → "Project"
3. Import `Nullifier-Systems/velo` repository
4. Authorize GitHub access if prompted

### Step 2: Configure Project

**Framework Preset:** Docusaurus

**Root Directory:** `website`

**Build Command:** `npm run build`

**Output Directory:** `build`

**Install Command:** `npm install`

**Node Version:** 20.x

### Step 3: Deploy

1. Click "Deploy"
2. Wait 2-3 minutes for build
3. Get deployment URL: `https://velo-docs.vercel.app`

### Step 4: Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add custom domain: `docs.velo.network`
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

## Option 2: Deploy via Vercel CLI

### Install Vercel CLI

```bash
npm i -g vercel
```

### Deploy

```bash
cd website
vercel
```

Follow prompts:
- **Set up and deploy:** Yes
- **Link to existing project:** No (first time)
- **Project name:** velo-docs
- **Directory:** `./` (already in website/)
- **Override settings:** No

### Production Deployment

```bash
vercel --prod
```

## Option 3: Deploy via GitHub Actions

### Create Workflow File

Add `.github/workflows/deploy-docs.yml`:

```yaml
name: Deploy Docs

on:
  push:
    branches: [main]
    paths:
      - 'website/**'
      - 'docs/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
          cache-dependency-path: website/package-lock.json
      
      - name: Install dependencies
        run: cd website && npm ci
      
      - name: Build
        run: cd website && npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: website
```

### Add Secrets

In GitHub repo settings → Secrets and variables → Actions:

1. `VERCEL_TOKEN`: Get from vercel.com/account/tokens
2. `VERCEL_ORG_ID`: Get from project `.vercel/project.json`
3. `VERCEL_PROJECT_ID`: Get from project `.vercel/project.json`

## Verification

After deployment, verify:

1. **Homepage loads:** `https://your-deployment.vercel.app`
2. **Navigation works:** Click through sidebar links
3. **Search works:** Type in search bar
4. **Mobile responsive:** Test on phone
5. **Dark mode:** Toggle theme

## Troubleshooting

### Build Fails

**Check:**
- Node version is 20+
- All dependencies in `package.json`
- No TypeScript errors
- Run `npm run build` locally first

### Pages Not Found

**Check:**
- File paths in `sidebars.ts`
- Markdown frontmatter
- Relative links use `.md` extension

### Styling Issues

**Check:**
- `custom.css` loaded correctly
- CSS variables defined for both themes
- No conflicting styles

## Updating Documentation

After deploying:

1. Edit markdown files in `website/docs/`
2. Commit and push to main branch
3. Vercel auto-deploys (if connected to GitHub)
4. Or run `vercel --prod` manually

## Custom Configuration

### Environment Variables

Add in Vercel dashboard → Settings → Environment Variables:

- `NEXT_PUBLIC_ALGOLIA_APP_ID` (for search)
- `NEXT_PUBLIC_ALGOLIA_API_KEY`
- `NEXT_PUBLIC_ALGOLIA_INDEX_NAME`

### Analytics

Add to `docusaurus.config.ts`:

```typescript
gtag: {
  trackingID: 'G-XXXXXXXXXX',
  anonymizeIP: true,
},
```

### SEO

Add to each markdown file frontmatter:

```yaml
---
title: Page Title
description: SEO description
keywords: [velo, stellar, escrow]
---
```

## Next Steps

After successful deployment:

1. ✅ Update main README with docs URL
2. ✅ Add link to Drips Wave submission
3. ✅ Share with community
4. ✅ Monitor analytics
5. ✅ Collect feedback

## Support

- **Docusaurus Docs:** https://docusaurus.io/docs/deployment
- **Vercel Docs:** https://vercel.com/docs
- **Issues:** https://github.com/Nullifier-Systems/velo/issues
