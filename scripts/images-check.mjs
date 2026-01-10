import { readdir, stat } from 'fs/promises';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');
const imagesDir = join(rootDir, 'public', 'images');

const MAX_HERO_SIZE_KB = 450;
const MAX_OTHER_SIZE_KB = 350;

// Allowlist for exceptions (if needed)
const SIZE_ALLOWLIST = [
  // Add filenames here if they need to exceed limits
];

async function checkImages() {
  console.log('🔍 Checking image sizes and formats...\n');
  
  const entries = await readdir(imagesDir);
  const issues = {
    oversized: [],
    pngWarnings: [],
    passed: []
  };
  
  for (const entry of entries) {
    const fullPath = join(imagesDir, entry);
    const stats = await stat(fullPath);
    const ext = extname(entry).toLowerCase();
    
    if (!['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg'].includes(ext)) {
      continue;
    }
    
    const sizeKB = stats.size / 1024;
    const isHero = entry.includes('hero-') || entry.includes('--1600') || entry.includes('--1920');
    const maxSize = isHero ? MAX_HERO_SIZE_KB : MAX_OTHER_SIZE_KB;
    
    // Check if oversized
    if (sizeKB > maxSize && !SIZE_ALLOWLIST.includes(entry)) {
      issues.oversized.push({
        file: entry,
        sizeKB: sizeKB.toFixed(2),
        maxSize,
        type: isHero ? 'hero' : 'other'
      });
    }
    
    // Warn about PNG usage
    if (ext === '.png' && sizeKB > 100) {
      issues.pngWarnings.push({
        file: entry,
        sizeKB: sizeKB.toFixed(2)
      });
    }
    
    if (sizeKB <= maxSize) {
      issues.passed.push({
        file: entry,
        sizeKB: sizeKB.toFixed(2)
      });
    }
  }
  
  // Report
  console.log(`✓ Checked ${issues.passed.length + issues.oversized.length} images\n`);
  
  if (issues.oversized.length > 0) {
    console.error('❌ OVERSIZED IMAGES:\n');
    for (const img of issues.oversized) {
      console.error(`   ${img.file}`);
      console.error(`   Size: ${img.sizeKB} KB (max ${img.maxSize} KB for ${img.type})\n`);
    }
  }
  
  if (issues.pngWarnings.length > 0) {
    console.warn('⚠️  PNG CONVERSION RECOMMENDED:\n');
    for (const img of issues.pngWarnings) {
      console.warn(`   ${img.file} (${img.sizeKB} KB)`);
      console.warn(`   Consider converting to WebP for better compression\n`);
    }
  }
  
  console.log(`\n📊 Summary:`);
  console.log(`   ✅ Passed: ${issues.passed.length}`);
  console.log(`   ❌ Oversized: ${issues.oversized.length}`);
  console.log(`   ⚠️  PNG warnings: ${issues.pngWarnings.length}`);
  
  if (issues.oversized.length > 0) {
    console.error('\n❌ Image size check failed');
    process.exit(1);
  }
  
  console.log('\n✅ All images within size limits');
}

checkImages().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});
