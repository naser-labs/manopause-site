# GitHub Enterprise Private Repo → Public Website Deployment

## 🎯 Quick Start

Your Astro site is configured to deploy from a **private GitHub Enterprise repository** to a **public website** using GitHub Actions.

### Prerequisites Checklist

- ✅ Repository is **private** in GitHub Enterprise
- ✅ Astro site builds successfully with `npm run build`
- ✅ Build output is in `dist/` directory
- ✅ Choose hosting provider: Azure Static Web Apps OR Cloudflare Pages

---

## 🚀 Setup (Choose One)

### Option A: Azure Static Web Apps

1. **Create Azure resource** (see [docs/deployment.md](./deployment.md#option-1-azure-static-web-apps-recommended))
2. **Get deployment token** from Azure Portal
3. **Add to GitHub**: Settings → Secrets → Add `AZURE_SWA_API_TOKEN`
4. **Push to main** → Workflow runs automatically
5. **Your site is live!** 🎉

### Option B: Cloudflare Pages

1. **Get Cloudflare credentials** (see [docs/deployment.md](./deployment.md#option-2-cloudflare-pages-alternative))
2. **Add to GitHub**: Settings → Secrets
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
3. **Push to main** → Workflow runs automatically
4. **Your site is live!** 🎉

---

## 📋 What Was Set Up

### GitHub Actions Workflows

- `.github/workflows/deploy-azure-swa.yml` - Azure deployment
- `.github/workflows/deploy-cloudflare-pages.yml` - Cloudflare deployment

Both workflows:
- ✅ Run on push to `main`
- ✅ Build with `npm ci` + `npm run build`
- ✅ Verify `dist/index.html` exists
- ✅ Deploy to hosting provider
- ✅ Use minimal security permissions

### Documentation

- `docs/deployment.md` - Complete setup guide with screenshots, troubleshooting, and architecture diagrams

### Package Scripts

- `npm run verify:dist` - Verify build output exists (already used in workflows)

---

## 🔐 Required Secrets

### For Azure (if using)
- `AZURE_SWA_API_TOKEN` - From Azure Portal → Static Web App → Deployment tokens

### For Cloudflare (if using)
- `CLOUDFLARE_API_TOKEN` - From Cloudflare Dashboard → API Tokens
- `CLOUDFLARE_ACCOUNT_ID` - From Cloudflare Dashboard → Account settings

**Add secrets at:** Repository → Settings → Secrets and variables → Actions

---

## 📊 Deployment Status

Check deployment status:
- Go to **Actions** tab in GitHub
- Click on latest workflow run
- All steps should be ✅ green

---

## 🌐 Accessing Your Site

After successful deployment:

### Azure
- Default URL: `https://<random-name>.azurestaticapps.net`
- Find in: Azure Portal → Your Static Web App → Overview

### Cloudflare
- Default URL: `https://<project-name>.pages.dev`
- Find in: Cloudflare Dashboard → Workers & Pages → Your project

### Custom Domain
See [docs/deployment.md](./deployment.md) for custom domain setup.

---

## ✅ Verification

Test that your site is **publicly accessible**:

1. Open **incognito/private browser** (no GitHub login)
2. Navigate to your deployment URL
3. Site should load **without authentication**
4. Test navigation and features

---

## 🛠️ Troubleshooting

### Build fails in GitHub Actions
- Check workflow logs in Actions tab
- Look for "Verify build output" step
- Ensure `npm run build` works locally

### Deployment fails
- Verify secrets are set correctly (no extra spaces)
- Check hosting provider status pages
- Review [Common Issues](./deployment.md#common-issues) in docs

### Site requires GitHub login
- This means you're still using GitHub Pages with Private visibility
- Ensure the new workflow (Azure/Cloudflare) ran successfully
- Disable old GitHub Pages workflow

---

## 📚 Full Documentation

For complete setup instructions, architecture details, and troubleshooting:

👉 **[Read docs/deployment.md](./deployment.md)**

Includes:
- Step-by-step setup with screenshots
- Architecture diagrams
- Custom domain configuration
- Security best practices
- Comparison: Azure vs Cloudflare
- Rollback procedures
- Monitoring and maintenance

---

## 🎓 Next Steps

1. ✅ Choose Azure or Cloudflare
2. ✅ Set up secrets in GitHub
3. ✅ Push to `main` to trigger deployment
4. ✅ Verify site is public (incognito test)
5. ✅ Configure custom domain (optional)
6. ✅ Disable old GitHub Pages workflow

---

## 💡 Why This Setup?

**Problem:** GitHub Enterprise sets repos to private. GitHub Pages with "Private" visibility requires GitHub authentication to view.

**Solution:** Deploy built static site to external hosting via GitHub Actions.

**Result:**
- 🔒 Repository stays **private** (code, docs, discussions)
- 🌍 Website is **publicly accessible** (no login required)
- 🤖 Fully automated CI/CD
- 🚀 Fast global CDN delivery

---

## 🆘 Need Help?

1. Check [docs/deployment.md](./deployment.md) troubleshooting section
2. Review GitHub Actions logs
3. Verify hosting provider status
4. Check DNS configuration (for custom domains)

---

**Happy Deploying! 🚀**
