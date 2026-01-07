# manopause.help

**Clarity, calm, and boundaries — without blame.**

An educational resource for understanding relationship conflict, setting healthy boundaries, and accessing support.

## Overview

manopause.help is a static website built with [Astro](https://astro.build) that provides:

- Educational content about relationship dynamics and conflict patterns
- Practical tools for de-escalation, boundaries, and documentation
- Age-appropriate resources for children and teens
- Support guidance for families and loved ones
- Safety-first orientation with crisis resources

## Tech Stack

- **Framework**: Astro 4.x with MDX support
- **Styling**: CSS custom properties + scoped component styles
- **Deployment**: GitHub Pages with GitHub Actions CI/CD
- **Domain**: Custom domain via GoDaddy

## Local Development

### Prerequisites

- Node.js 20+ 
- npm 10+

### Setup

```bash
# Clone the repository
git clone https://github.com/naser-labs/manopause-site.git
cd manopause-site

# Install dependencies
npm ci

# Start development server
npm run dev
```

The site will be available at `http://localhost:3000` (or the port Astro assigns)

### Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production to `./dist` |
| `npm run preview` | Preview production build locally |
| `npm run audit:contrast` | Run Playwright + axe contrast audit (writes to `reports/`) |
| `npm run audit:contrast:ci` | Build then run the contrast audit (CI-friendly) |
| `npm run lint:domain` | Fail if built HTML contains `www.manopause.help` |

## Accessibility: Contrast Audit

- Run locally: `npm run build` then `npm run audit:contrast`
- CI run: `npm run audit:contrast:ci` (builds, serves, audits)
- Outputs:
   - `reports/contrast-report.json`
   - `reports/contrast-report.md`
   - `reports/screenshots/` for failing routes
- Domain guardrail: `npm run lint:domain` fails if any built HTML references `www.manopause.help`.

GitHub Actions workflow `.github/workflows/contrast-audit.yml` runs on PRs and `main`, uploading reports as artifacts and failing if contrast violations remain.

## Project Structure

```
manopause-site/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml    # GitHub Actions deployment CI/CD
├── public/
│   ├── CNAME                   # Custom domain config
│   ├── favicon.svg             # Site favicon
│   ├── og-image.svg            # Open Graph image
│   └── robots.txt              # Search engine directives
├── src/
│   ├── components/             # Reusable components
│   │   ├── PatternCard.astro
│   │   ├── SafetyCallout.astro
│   │   └── ScriptBlock.astro
│   ├── layouts/                # Page layouts
│   │   ├── ArticleLayout.astro
│   │   └── BaseLayout.astro
│   ├── pages/                  # All site pages
│   │   ├── index.astro         # Homepage
│   │   ├── start-here/         # Guided assessment
│   │   ├── get-help/           # Crisis resources
│   │   ├── learn/              # Educational content
│   │   ├── tools/              # Practical tools
│   │   ├── for-men/            # Men's resources
│   │   ├── for-women/          # Women's resources
│   │   ├── for-children/       # Youth resources
│   │   ├── for-families/       # Family support
│   │   ├── about/              # About & ethics
│   │   └── ...                 # Legal pages
│   └── styles/
│       └── global.css          # Design system
├── astro.config.mjs            # Astro configuration
├── package.json
└── README.md
```

## Deployment Strategy

### Public vs. Private Repositories

This repository (`manopause-site`) is **PRIVATE** and contains all source code. The public website is hosted using a separate public repository (`manopause-site-pages`) that contains only the static build artifacts (HTML, CSS, JavaScript).

**Why this approach?**
- ✅ Source code stays private
- ✅ Public can view the site
- ✅ Visitors cannot see source configuration or internal documentation
- ✅ Simple, secure, GitHub Pages native

### Automatic Deployment (GitHub Actions)

The site automatically deploys when changes are pushed to the `main` branch of the private repo.

**Deployment Flow:**
1. Push to `main` in `manopause-site` (private)
2. GitHub Actions workflow `deploy-pages.yml` triggers
3. Workflow builds Astro site → produces `./dist`
4. Entire `./dist` content synced to `manopause-site-pages` repo
5. GitHub Pages serves public repo as the live website

#### Initial Setup Checklist

1. **Create/Use the public pages repo:**
   - Repository: `naser-labs/manopause-site-pages` (already created)
   - This repo contains **only** build artifacts (HTML/CSS/JS)
   - No source code or secrets here

2. **Create a fine-grained personal access token (PAT):**
   - Go to GitHub Settings → Developer Settings → Personal access tokens → Fine-grained tokens
   - **Name**: `Pages Deploy Token`
   - **Resource owner**: `naser-labs`
   - **Repository access**: Select only `manopause-site-pages`
   - **Permissions**:
     - Repository permissions:
       - Contents: **Read and Write** (to push built files)
   - Copy the token
   
3. **Store the token as a repository secret:**
   - Go to `manopause-site` (private repo) Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - **Name**: `PAGES_DEPLOY_TOKEN`
   - **Value**: Paste the token from step 2
   - Click "Add secret"

4. **Enable GitHub Pages in the public repo:**
   - Go to `naser-labs/manopause-site-pages` → Settings → Pages
   - Under "Build and deployment":
     - **Source**: Select "Deploy from a branch"
     - **Branch**: Select `main`
     - **Folder**: `/` (root)
   - Save

5. **Test the workflow (optional):**
   - Go to Actions → Deploy Public Site (Private Source)
   - Click "Run workflow" → select `main` branch → Run
   - Watch the build and deployment logs
   - Once complete, visit `https://naser-labs.github.io/manopause-site-pages/`

#### Site URLs

**Before custom domain:**
- `https://naser-labs.github.io/manopause-site-pages/`

**After custom domain is configured:**
- `https://manopause.help` (via CNAME in public repo's `public/CNAME`)

### Custom Domain Setup (GoDaddy)

#### Step 1: Configure the Public Repo

1. In `manopause-site-pages` repo, create/update `public/CNAME`:
   ```
   manopause.help
   ```
   (The workflow will copy this to the public repo)

2. In `manopause-site-pages` Settings → Pages:
   - Under "Custom domain", enter `manopause.help`
   - Check "Enforce HTTPS" (after DNS propagates)

#### Step 2: Configure GoDaddy DNS

Add these DNS records in your GoDaddy DNS Management:

**For apex domain (manopause.help):**

| Type | Name | Value | TTL |
|------|------|-------|-----|
| A | @ | 185.199.108.153 | 600 |
| A | @ | 185.199.109.153 | 600 |
| A | @ | 185.199.110.153 | 600 |
| A | @ | 185.199.111.153 | 600 |

**For www subdomain:**

| Type | Name | Value | TTL |
|------|------|-------|-----|
| CNAME | www | naser-labs.github.io | 600 |

#### Step 3: Verify

1. Wait for DNS propagation (usually 5 minutes to 48 hours)
2. Visit https://manopause.help to verify
3. Ensure HTTPS is working (green padlock)

### Token Rotation

To rotate the `PAGES_DEPLOY_TOKEN`:

1. Go to GitHub Settings → Developer Settings → Personal access tokens → Fine-grained tokens
2. Find and delete the old `Pages Deploy Token`
3. Create a new one following the same steps as initial setup
4. Update the secret in `manopause-site` repo:
   - Settings → Secrets and variables → Actions
   - Select `PAGES_DEPLOY_TOKEN` → Update
   - Paste new token value

### Troubleshooting

**Workflow fails to deploy:**
- Check that `PAGES_DEPLOY_TOKEN` secret exists in the private repo
- Verify token has write access to `manopause-site-pages`
- Review GitHub Actions logs for error details

**Custom domain not working:**
- Verify DNS records in GoDaddy
- Check that `public/CNAME` file exists in `manopause-site-pages`
- Wait for DNS propagation
- Try clearing browser cache and hard-refresh

**HTTPS certificate issues:**
- DNS must propagate first
- Uncheck and re-check "Enforce HTTPS" in Pages settings
- Wait 5–10 minutes and try again

## Content Guidelines

All content follows these principles:

1. **Educational only** — not medical, legal, or therapeutic advice
2. **Safety-first** — crisis resources always accessible
3. **Non-pathologizing** — focus on patterns and behaviors, not diagnoses
4. **Trauma-informed** — respectful, non-blaming language
5. **Culturally sensitive** — inclusive of diverse backgrounds
6. **Age-appropriate** — separate content for children/teens

## Contributing

This is an educational resource. To contribute:

1. Fork the **private** repository if you have access
2. Create a feature branch
3. Make your changes following content guidelines
4. Submit a pull request

All contributions must maintain the site's educational, non-diagnostic approach.

## License

Content is © manopause.help. Brief excerpts may be shared with attribution. Contact for other uses.

## Support

For questions about the site:
- General: hello@manopause.help
- Technical: tech@manopause.help
- Accessibility: accessibility@manopause.help

**If you or someone you know is in immediate danger, call 911 or your local emergency services.**

**National Domestic Violence Hotline: 1-800-799-7233**
