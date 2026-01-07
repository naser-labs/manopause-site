import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { promises as fs, createReadStream } from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import http from 'http';

const distDir = path.resolve('dist');
const reportsDir = path.resolve('reports');
const screenshotsDir = path.join(reportsDir, 'screenshots');
const isCI = process.argv.includes('--ci');
const port = process.env.A11Y_PORT || 4173;
const baseUrl = process.env.A11Y_BASE_URL || `http://localhost:${port}`;
const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

async function ensureBuild() {
  try {
    await fs.access(path.join(distDir, 'index.html'));
    return false;
  } catch {
    console.log('ℹ️ dist not found; running build...');
    await runCommand(npmCmd, ['run', 'build']);
    return true;
  }
}

function runCommand(cmd, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: 'inherit', ...options });
    child.on('exit', (code) => {
      if (code === 0) return resolve();
      reject(new Error(`${cmd} ${args.join(' ')} exited with code ${code}`));
    });
  });
}

async function discoverRoutesFromDist(root) {
  const routes = new Set();

  async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
      } else if (entry.isFile() && entry.name.endsWith('.html')) {
        const rel = path.relative(root, full).replace(/\\/g, '/');
        let route = '/';
        if (rel === 'index.html') {
          route = '/';
        } else if (rel.endsWith('/index.html')) {
          route = `/${rel.slice(0, -'index.html'.length)}`;
        } else {
          route = `/${rel.replace(/\.html$/, '')}`;
        }
        routes.add(route);
      }
    }
  }

  await walk(root);
  return Array.from(routes).sort();
}

async function startPreviewServer() {
  const server = http.createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent(new URL(req.url, baseUrl).pathname);
      let filePath = path.join(distDir, urlPath);
      let stats;

      try {
        stats = await fs.stat(filePath);
      } catch {
        // not found; try index fallback below
      }

      if (stats?.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
        stats = await fs.stat(filePath);
      }

      if (!stats || !stats.isFile()) {
        filePath = path.join(distDir, urlPath.replace(/\/$/, ''), 'index.html');
        stats = await fs.stat(filePath);
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = mimeTypes[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });
      createReadStream(filePath).pipe(res);
    } catch (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
    }
  });

  return new Promise((resolve, reject) => {
    server.listen(port, () => {
      console.log(`📡 Serving ${distDir} at ${baseUrl}`);
      resolve(server);
    });
    server.on('error', reject);
  });
}

function safeName(route) {
  if (route === '/') return 'home';
  return route
    .replace(/^\//, '')
    .replace(/\/$/, '')
    .replace(/\//g, '__')
    .replace(/[^a-zA-Z0-9_-]/g, '-');
}

async function writeReports({ results, violations, pagesTested }) {
  await fs.mkdir(reportsDir, { recursive: true });
  await fs.mkdir(screenshotsDir, { recursive: true });

  const jsonReport = {
    generatedAt: new Date().toISOString(),
    baseUrl,
    pagesTested,
    totalViolations: violations,
    results,
  };
  await fs.writeFile(path.join(reportsDir, 'contrast-report.json'), JSON.stringify(jsonReport, null, 2));

  const lines = [];
  lines.push('# Contrast Audit Report');
  lines.push('');
  lines.push(`- Generated: ${jsonReport.generatedAt}`);
  lines.push(`- Base URL: ${baseUrl}`);
  lines.push(`- Pages tested: ${pagesTested}`);
  lines.push(`- Total routes with color-contrast violations: ${results.filter(r => r.issues.length > 0).length}`);
  lines.push('');

  for (const route of results) {
    lines.push(`## ${route.route}`);
    if (route.issues.length === 0) {
      lines.push('- ✅ No color-contrast violations');
      lines.push('');
      continue;
    }
    for (const issue of route.issues) {
      lines.push(`- ❌ ${issue.description}`);
      lines.push(`  - Impact: ${issue.impact}`);
      lines.push(`  - Selectors: ${issue.selectors.join(', ')}`);
      lines.push(`  - Snippet: ${issue.htmlSnippet}`);
      lines.push(`  - Help: ${issue.helpUrl}`);
    }
    lines.push('');
  }

  await fs.writeFile(path.join(reportsDir, 'contrast-report.md'), lines.join('\n'));
}

async function runAudit() {
  await ensureBuild();
  const routes = await discoverRoutesFromDist(distDir);
  if (routes.length === 0) {
    throw new Error('No routes found in dist. Build the site first.');
  }

  const server = await startPreviewServer();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const results = [];
  let totalViolations = 0;

  try {
    for (const route of routes) {
      const url = `${baseUrl}${route}`;
      console.log(`🔎 Auditing ${url}`);
      await page.goto(url, { waitUntil: 'networkidle' });

      const axe = new AxeBuilder({ page }).withTags(['wcag2aa']);
      const analysis = await axe.analyze();
      const colorIssues = analysis.violations.filter((v) => v.id === 'color-contrast');

      if (colorIssues.length > 0) {
        const screenshotPath = path.join(screenshotsDir, `${safeName(route) || 'page'}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true });
      }

      const issues = colorIssues.map((v) => ({
        id: v.id,
        description: v.description,
        helpUrl: v.helpUrl,
        impact: v.impact,
        selectors: v.nodes.flatMap((n) => n.target).slice(0, 5),
        htmlSnippet: v.nodes[0]?.html?.slice(0, 200) || '',
      }));

      totalViolations += issues.length;
      results.push({ route, issues });
    }
  } finally {
    await writeReports({ results, violations: totalViolations, pagesTested: routes.length });
    await browser.close();
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  }

  if (totalViolations > 0) {
    console.error(`❌ Contrast violations found: ${totalViolations}`);
    process.exit(1);
  }

  console.log('✅ No contrast violations found');
}

runAudit().catch((err) => {
  console.error(err);
  process.exit(1);
});
