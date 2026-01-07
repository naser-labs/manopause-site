import { promises as fs } from 'fs';
import path from 'path';

const target = 'www.manopause.help';
const root = process.argv[2] || 'dist';

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const res = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(res);
    return res;
  }));
  return files.flat();
}

async function main() {
  try {
    await fs.access(root);
  } catch {
    console.error(`❌ Directory not found: ${root}. Build the site first.`);
    process.exit(1);
  }

  const files = (await walk(root)).filter((f) => f.endsWith('.html'));
  const offenders = [];

  for (const file of files) {
    const content = await fs.readFile(file, 'utf8');
    if (content.includes(target)) {
      offenders.push(file);
    }
  }

  if (offenders.length > 0) {
    console.error(`❌ Found disallowed domain "${target}" in: \n- ${offenders.join('\n- ')}`);
    process.exit(1);
  }

  console.log(`✅ No occurrences of "${target}" found in ${files.length} HTML files under ${root}`);
}

main();
