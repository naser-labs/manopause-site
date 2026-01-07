# Deployment Guide for GitHub Enterprise Private Repositories

## Problem Statement

After migrating to **GitHub Enterprise**, all repositories are set to **private** by default. When using GitHub Pages in Enterprise with "Private" visibility, **the published site is not publicly accessible** — it requires GitHub authentication to view.

This creates a problem: we want to keep our **repository private** (source code, documentation, internal discussions) but make the **website publicly accessible** on the internet.

## Solution

Deploy the built static site to an **external hosting provider** using GitHub Actions CI/CD:

- **Repository**: Stays private in GitHub Enterprise
- **Website**: Publicly accessible via Azure Static Web Apps or Cloudflare Pages
- **Deployment**: Automated via GitHub Actions on every push to `main`

---

## Architecture Overview

```
┌─────────────────────────────────────────┐
│  GitHub Enterprise (Private Repo)      │
│  ┌───────────────────────────────────┐ │
│  │ Source Code (Astro site)          │ │
│  │ - src/                            │ │
│  │ - public/                         │ │
│  │ - astro.config.mjs                │ │
│  └───────────────────────────────────┘ │
│               │                         │
│               │ Push to main            │
│               ▼                         │
│  ┌───────────────────────────────────┐ │
│  │ GitHub Actions Workflow           │ │
│  │ 1. npm ci                         │ │
│  │ 2. npm run build                  │ │
│  │ 3. Verify dist/index.html exists  │ │
│  │ 4. Deploy dist/ to hosting        │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
                │
                │ Deploy dist/
                ▼
┌─────────────────────────────────────────┐
│  External Hosting (Public)              │
│  ┌──────────────────────────────────┐  │
│  │ Azure Static Web Apps            │  │
│  │        OR                         │  │
│  │ Cloudflare Pages                 │  │
│  └──────────────────────────────────┘  │
│                                         │
│  Public URL: https://manopause.help    │
└─────────────────────────────────────────┘
```

---

## Deployment Options

We provide **two deployment workflows**:

1. **Azure Static Web Apps** (Primary) - `.github/workflows/deploy-azure-swa.yml`
2. **Cloudflare Pages** (Alternative) - `.github/workflows/deploy-cloudflare-pages.yml`

Choose **one** based on your organization's preferences, existing infrastructure, or permissions.

---

## Option 1: Azure Static Web Apps (Recommended)

### Features
- ✅ Free tier available (100 GB bandwidth/month)
- ✅ Built-in staging environments for PR previews
- ✅ Custom domains with automatic SSL
- ✅ Global CDN with Azure
- ✅ Enterprise-friendly (Microsoft ecosystem)

### Setup Steps

#### 1. Create Azure Static Web App Resource

**Via Azure Portal:**

1. Go to [Azure Portal](https://portal.azure.com/)
2. Click **"Create a resource"** → Search for **"Static Web Apps"**
3. Click **"Create"**
4. Fill in the form:
   - **Subscription**: Your Azure subscription
   - **Resource Group**: Create new or use existing
   - **Name**: `manopause-site` (or your preferred name)
   - **Plan type**: **Free** (sufficient for most sites)
   - **Region**: Choose closest to your users
   - **Source**: Select **"Other"** (we'll deploy via GitHub Actions)
5. Click **"Review + create"** → **"Create"**

**Via Azure CLI:**

```bash
# Login to Azure
az login

# Create resource group (if needed)
az group create --name manopause-rg --location eastus2

# Create Static Web App
az staticwebapp create \
  --name manopause-site \
  --resource-group manopause-rg \
  --location eastus2 \
  --sku Free
```

#### 2. Get Deployment Token

**Via Azure Portal:**

1. Navigate to your Static Web App resource
2. Go to **"Settings"** → **"Deployment tokens"**
3. Copy the **deployment token** (or generate a new one)

**Via Azure CLI:**

```bash
az staticwebapp secrets list \
  --name manopause-site \
  --resource-group manopause-rg \
  --query "properties.apiKey" \
  --output tsv
```

#### 3. Add Secret to GitHub

1. Go to your GitHub Enterprise repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **"New repository secret"**
4. Name: `AZURE_SWA_API_TOKEN`
5. Value: Paste the deployment token from Azure
6. Click **"Add secret"**

#### 4. Deploy

The workflow will automatically run on:
- Push to `main` branch
- Pull request creation/updates (creates preview environment)
- Manual trigger via **Actions** tab → **"Deploy to Azure Static Web Apps"** → **"Run workflow"**

#### 5. Configure Custom Domain (Optional)

1. In Azure Portal, go to your Static Web App
2. Click **"Custom domains"**
3. Click **"+ Add"** → **"Custom domain on other DNS"**
4. Enter your domain: `manopause.help`
5. Azure will provide a **TXT record** and **CNAME record**
6. Add these to your DNS provider:
   ```
   TXT   @   <verification-string>
   CNAME @   <your-swa>.azurestaticapps.net
   ```
7. Wait for DNS propagation (can take up to 48 hours)
8. Azure will automatically provision SSL certificate

#### 6. Get Your Site URL

- **Default URL**: `https://<random-name>.azurestaticapps.net`
- **Custom domain**: `https://manopause.help` (after DNS setup)

Find your URL:
- Azure Portal → Your Static Web App → **"Overview"** → **"URL"**

---

## Option 2: Cloudflare Pages (Alternative)

### Features
- ✅ Free unlimited bandwidth
- ✅ Fast global CDN (Cloudflare's network)
- ✅ Built-in analytics
- ✅ Easy custom domain setup (if you use Cloudflare DNS)
- ✅ PR preview environments

### Setup Steps

#### 1. Create Cloudflare Account

1. Sign up at [Cloudflare](https://dash.cloudflare.com/sign-up)
2. Verify your email

#### 2. Get Account ID

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Click on your profile icon (top right) → **"My Profile"**
3. Scroll down to **"API Tokens"** section
4. On the left sidebar, note your **Account ID** (or get it from URL: `dash.cloudflare.com/<account-id>/`)

**Alternative method:**
1. Go to any domain in your account → **"Overview"** tab
2. Scroll down to **"API"** section → copy **Account ID**

#### 3. Create API Token

1. In Cloudflare Dashboard → **"My Profile"** → **"API Tokens"**
2. Click **"Create Token"**
3. Choose **"Edit Cloudflare Workers"** template (or create custom)
4. Configure permissions:
   - **Account** → **Cloudflare Pages** → **Edit**
5. Set **Account Resources**: Include your account
6. Click **"Continue to summary"** → **"Create Token"**
7. **Copy the token immediately** (won't be shown again)

#### 4. Add Secrets to GitHub

1. Go to your GitHub Enterprise repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Add two secrets:

   **Secret 1:**
   - Name: `CLOUDFLARE_API_TOKEN`
   - Value: The API token from step 3

   **Secret 2:**
   - Name: `CLOUDFLARE_ACCOUNT_ID`
   - Value: Your account ID from step 2

#### 5. Create Cloudflare Pages Project (First Deploy)

**Important:** The first deployment must be done manually or via workflow. The workflow will automatically create the project if it doesn't exist.

**Option A: Let the workflow create it**
1. Push to `main` branch
2. The workflow will create the project named `manopause` automatically

**Option B: Create manually in Cloudflare Dashboard**
1. Go to Cloudflare Dashboard → **"Workers & Pages"**
2. Click **"Create application"** → **"Pages"** → **"Connect to Git"**
3. Select **"Direct Upload"** (since we deploy via GitHub Actions)
4. Project name: `manopause`
5. Click **"Create project"**

#### 6. Configure Custom Domain (Optional)

**If your domain uses Cloudflare DNS:**

1. Go to **"Workers & Pages"** → Your project (`manopause`)
2. Click **"Custom domains"** tab
3. Click **"Set up a custom domain"**
4. Enter: `manopause.help`
5. Cloudflare automatically configures DNS (if domain is on Cloudflare)

**If your domain uses external DNS:**

1. Add a CNAME record at your DNS provider:
   ```
   CNAME @ manopause.pages.dev
   ```
2. Add the custom domain in Cloudflare Pages as above
3. Verify domain ownership via DNS TXT record (Cloudflare will provide)

#### 7. Get Your Site URL

- **Default URL**: `https://manopause.pages.dev`
- **Custom domain**: `https://manopause.help` (after setup)

---

## Verifying Deployment

### After Workflow Completes

1. Go to **GitHub Actions** tab in your repository
2. Click on the latest workflow run
3. Check that all steps passed ✅
4. Find the deployment URL in the workflow logs

### Test Public Access

1. Open an **incognito/private browser window** (no GitHub login)
2. Navigate to your site URL
3. Verify the site loads without requiring authentication
4. Test navigation and functionality

### Common Issues

**Build fails with "dist/index.html not found":**
- Check build logs for errors
- Verify `package.json` has `"build": "astro build"` script
- Ensure Astro config uses `output: 'static'`

**Azure deployment fails:**
- Verify `AZURE_SWA_API_TOKEN` secret is set correctly
- Check token hasn't expired (regenerate if needed)
- Ensure Azure Static Web App resource exists

**Cloudflare deployment fails:**
- Verify `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are correct
- Check API token has correct permissions (Cloudflare Pages: Edit)
- Ensure project name matches (`manopause` in workflow)

---

## Workflow Configuration

### Node Version

Both workflows use **Node.js 20** (LTS). This is specified in:
```yaml
node-version: '20'
```

If your project requires a different version, update the workflow files.

### Build Verification

Both workflows include a verification step to ensure `dist/index.html` exists before deployment:

```yaml
- name: Verify build output
  run: |
    if [ ! -f "dist/index.html" ]; then
      echo "❌ ERROR: Build failed - dist/index.html not found"
      exit 1
    fi
```

This provides clear, actionable error messages if the build fails.

### Security: Least Privilege Permissions

Both workflows follow enterprise security best practices:

**Azure workflow:**
```yaml
permissions:
  contents: read           # Read repo code
  pull-requests: write     # Comment on PRs (for preview URLs)
```

**Cloudflare workflow:**
```yaml
permissions:
  contents: read           # Read repo code
  deployments: write       # Create deployment status
```

---

## Disabling Old GitHub Pages Workflow

If you have an existing `.github/workflows/deploy-pages.yml` for GitHub Pages, you should **disable or delete it**:

### Option 1: Delete the file
```bash
git rm .github/workflows/deploy-pages.yml
git commit -m "Remove private GitHub Pages workflow"
git push origin main
```

### Option 2: Rename/archive it
```bash
git mv .github/workflows/deploy-pages.yml .github/workflows/deploy-pages.yml.disabled
git commit -m "Disable private GitHub Pages workflow"
git push origin main
```

### Option 3: Disable in GitHub UI
1. Go to **Actions** tab
2. Click on the workflow name
3. Click **"..."** (three dots) → **"Disable workflow"**

---

## Choosing Between Azure and Cloudflare

| Feature | Azure Static Web Apps | Cloudflare Pages |
|---------|----------------------|------------------|
| Free tier bandwidth | 100 GB/month | Unlimited |
| PR preview environments | ✅ Yes | ✅ Yes |
| Custom domains | ✅ Yes (with SSL) | ✅ Yes (with SSL) |
| Global CDN | ✅ Azure CDN | ✅ Cloudflare (faster) |
| Setup complexity | Medium | Easy |
| Enterprise integration | ✅ Microsoft ecosystem | ⚠️ Third-party |
| API functions support | ✅ Yes (Azure Functions) | ✅ Yes (Workers) |
| Build time | ~2-3 min | ~1-2 min |

**Recommendation:**
- Use **Azure** if you're already in the Microsoft/Azure ecosystem
- Use **Cloudflare** if you want faster performance, unlimited bandwidth, or simpler setup

**You can enable both** if you want redundancy or to test which performs better for your users.

---

## Maintenance

### Updating Dependencies

Both workflows use `npm ci` for reproducible builds. To update dependencies:

```bash
npm update
npm run build  # Test locally
npm test       # If you have tests
git add package.json package-lock.json
git commit -m "Update dependencies"
git push origin main
```

### Monitoring Deployments

- **Azure**: Use Azure Portal → "Metrics" and "Logs" in your Static Web App
- **Cloudflare**: Use Cloudflare Dashboard → Analytics (built-in)

### Rolling Back

**Azure:**
1. Azure Portal → Your Static Web App → "Deployments"
2. Find previous successful deployment
3. Click **"..."** → **"Promote to production"**

**Cloudflare:**
1. Cloudflare Dashboard → Your Pages project → "Deployments"
2. Find previous deployment
3. Click **"..."** → **"Rollback to this deployment"**

**Git revert (works for both):**
```bash
git revert <commit-hash>
git push origin main
```

---

## Next Steps

1. ✅ **Choose your hosting provider** (Azure or Cloudflare)
2. ✅ **Follow the setup steps** above to configure secrets
3. ✅ **Push to main branch** to trigger first deployment
4. ✅ **Verify site is publicly accessible** in incognito mode
5. ✅ **Configure custom domain** (if needed)
6. ✅ **Disable old GitHub Pages workflow** (if exists)

---

## Support

If you encounter issues:

1. Check workflow logs in **GitHub Actions** tab
2. Verify all secrets are set correctly
3. Review the "Common Issues" section above
4. Check hosting provider status pages:
   - [Azure Status](https://status.azure.com/)
   - [Cloudflare Status](https://www.cloudflarestatus.com/)

---

## Additional Resources

### Azure Static Web Apps
- [Official Docs](https://learn.microsoft.com/en-us/azure/static-web-apps/)
- [Pricing](https://azure.microsoft.com/en-us/pricing/details/app-service/static/)
- [Custom Domains](https://learn.microsoft.com/en-us/azure/static-web-apps/custom-domain)

### Cloudflare Pages
- [Official Docs](https://developers.cloudflare.com/pages/)
- [Pricing](https://developers.cloudflare.com/pages/platform/limits/) (Free unlimited)
- [Custom Domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)

### Astro
- [Deployment Guides](https://docs.astro.build/en/guides/deploy/)
- [Astro + Azure SWA](https://docs.astro.build/en/guides/deploy/azure/)
- [Astro + Cloudflare](https://docs.astro.build/en/guides/deploy/cloudflare/)
