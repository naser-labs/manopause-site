# Migration Guide: From GitHub Pages to External Hosting

## Overview

This repository previously used GitHub Pages for deployment but has been migrated to external hosting (Azure Static Web Apps or Cloudflare Pages) to ensure the site is publicly accessible while keeping the repository private in GitHub Enterprise.

## What Changed

### Old Workflows (To Be Disabled)

1. **`.github/workflows/deploy.yml`** - Deploy to GitHub Pages
   - ❌ Won't work in Enterprise with private repos
   - ❌ Requires "Public" Pages visibility which may be restricted
   
2. **`.github/workflows/deploy-pages.yml`** - Deploy to separate public repo
   - ⚠️ Requires maintaining two repositories
   - ⚠️ More complex setup

### New Workflows (Active)

3. **`.github/workflows/deploy-azure-swa.yml`** - Deploy to Azure Static Web Apps ✅
   - ✅ Works with private repos
   - ✅ Publicly accessible site
   - ✅ PR preview environments
   
4. **`.github/workflows/deploy-cloudflare-pages.yml`** - Deploy to Cloudflare Pages ✅
   - ✅ Works with private repos
   - ✅ Publicly accessible site
   - ✅ Unlimited bandwidth

## Migration Steps

### Step 1: Choose Your New Hosting Provider

Pick **one** (or both for redundancy):
- **Azure Static Web Apps** (recommended for Microsoft/Azure users)
- **Cloudflare Pages** (recommended for speed/simplicity)

Follow setup in [docs/deployment.md](./deployment.md)

### Step 2: Configure Secrets

Add the required secrets to GitHub:
- For Azure: `AZURE_SWA_API_TOKEN`
- For Cloudflare: `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID`

### Step 3: Test New Deployment

1. Make a small commit and push to `main`
2. Check **Actions** tab for workflow runs
3. Verify new deployment succeeds
4. Test site is publicly accessible (incognito mode)

### Step 4: Disable Old Workflows

Once you've confirmed the new workflows work:

#### Option A: Disable via GitHub UI (Recommended)

1. Go to **Actions** tab
2. Click on workflow name (e.g., "Deploy to GitHub Pages")
3. Click **"..."** (three dots) → **"Disable workflow"**
4. Repeat for other old workflow

#### Option B: Rename Files to Disable

```bash
# Disable by adding .disabled extension
git mv .github/workflows/deploy.yml .github/workflows/deploy.yml.disabled
git mv .github/workflows/deploy-pages.yml .github/workflows/deploy-pages.yml.disabled
git commit -m "Disable old GitHub Pages workflows"
git push origin main
```

#### Option C: Delete Files (If Certain)

```bash
# Permanently remove old workflows
git rm .github/workflows/deploy.yml
git rm .github/workflows/deploy-pages.yml
git commit -m "Remove deprecated GitHub Pages workflows"
git push origin main
```

### Step 5: Update Custom Domain (If Applicable)

If you were using a custom domain with GitHub Pages:

#### For Azure Static Web Apps

1. Azure Portal → Your Static Web App → **"Custom domains"**
2. Click **"+ Add"** → Enter `manopause.help`
3. Add DNS records provided by Azure:
   ```
   TXT   @   <verification-string>
   CNAME @   <your-app>.azurestaticapps.net
   ```

#### For Cloudflare Pages

1. Cloudflare Dashboard → Your Pages project → **"Custom domains"**
2. Click **"Set up a custom domain"** → Enter `manopause.help`
3. If domain is on Cloudflare DNS, it auto-configures
4. Otherwise, add CNAME at your DNS provider:
   ```
   CNAME @ <project-name>.pages.dev
   ```

### Step 6: Verify End-to-End

1. ✅ Repository is private in GitHub
2. ✅ New workflow runs on push to `main`
3. ✅ Site deploys successfully
4. ✅ Site is publicly accessible (no GitHub login)
5. ✅ Custom domain points to new hosting (if applicable)
6. ✅ Old workflows are disabled

---

## Rollback Plan

If you need to rollback to the old setup:

### Re-enable Old Workflow

**Via GitHub UI:**
1. Actions → Select workflow → **"..."** → **"Enable workflow"**

**Via Git:**
```bash
git mv .github/workflows/deploy.yml.disabled .github/workflows/deploy.yml
git commit -m "Re-enable GitHub Pages deployment"
git push origin main
```

### Configure GitHub Pages

1. Repository → **Settings** → **Pages**
2. Source: **GitHub Actions**
3. Ensure Pages visibility is **Public** (if permitted)

---

## Comparison: Old vs New

| Feature | GitHub Pages (Old) | Azure/Cloudflare (New) |
|---------|-------------------|------------------------|
| Private repo support | ❌ Limited | ✅ Full support |
| Public site (no auth) | ⚠️ Requires Public visibility | ✅ Always public |
| Enterprise compatible | ⚠️ Depends on policy | ✅ Yes |
| PR previews | ❌ No | ✅ Yes |
| Custom domains | ✅ Yes | ✅ Yes |
| SSL/HTTPS | ✅ Yes | ✅ Yes |
| Bandwidth limits | ✅ 100 GB/month | ✅ Unlimited (CF) / 100 GB (Azure) |
| Build time | ~2 min | ~1-2 min |
| Cost | Free | Free tier available |

---

## Troubleshooting Migration

### Issue: Both old and new workflows running

**Solution:** Disable old workflows as described in Step 4 above.

### Issue: Custom domain not resolving

**Cause:** DNS still pointing to old GitHub Pages

**Solution:** 
1. Update DNS records to point to new hosting
2. Wait for DNS propagation (up to 48 hours)
3. Use `nslookup manopause.help` to verify

### Issue: Site requires GitHub login

**Cause:** Still accessing old GitHub Pages deployment

**Solution:**
1. Verify new workflow succeeded (check Actions tab)
2. Clear browser cache
3. Use new hosting URL (not github.io domain)

### Issue: Old secrets/tokens expired

**Cause:** `PAGES_DEPLOY_TOKEN` or similar may be expired

**Solution:** Not needed anymore! New workflows use different secrets (Azure or Cloudflare tokens).

---

## Cleanup Checklist

After successful migration:

- [ ] New workflow runs successfully
- [ ] Site is publicly accessible
- [ ] Custom domain configured (if applicable)
- [ ] Old workflows disabled/deleted
- [ ] Old secrets removed (optional):
  - `PAGES_DEPLOY_TOKEN` (if using deploy-pages.yml)
- [ ] Update README to reflect new deployment method
- [ ] Archive/delete old public pages repository (if using deploy-pages.yml)

---

## Questions?

See [docs/deployment.md](./deployment.md) for detailed setup instructions or troubleshooting.

---

**Migration completed?** Delete this file! 🎉

```bash
git rm docs/MIGRATION_GUIDE.md
git commit -m "Remove migration guide after successful migration"
git push origin main
```
