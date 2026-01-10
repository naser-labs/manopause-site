#!/usr/bin/env node

import { readdir, stat, mkdir } from 'fs/promises';
import { join, dirname, basename, extname } from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');
const imagesDir = join(rootDir, 'images');
const outputDir = join(rootDir, 'images-webp');

// WebP quality settings
const WEBP_QUALITY = 85; // 85% quality for good balance
const MAX_HERO_SIZE_KB = 450;
const MAX_OTHER_SIZE_KB = 350;

/**
 * Recursively scan directory for image files
 */
async function scanDirectory(dir, fileList = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    
    if (entry.isDirectory()) {
      await scanDirectory(fullPath, fileList);
    } else if (entry.isFile() && /\.(png|jpg|jpeg)$/i.test(entry.name)) {
      fileList.push(fullPath);
    }
  }
  
  return fileList;
}

/**
 * Convert image to WebP
 */
async function convertToWebP(inputPath, outputPath) {
  try {
    await sharp(inputPath)
      .webp({ quality: WEBP_QUALITY })
      .toFile(outputPath);
    
    return true;
  } catch (error) {
    console.error(`❌ Failed to convert ${basename(inputPath)}: ${error.message}`);
    return false;
  }
}

/**
 * Get file size in KB
 */
async function getFileSizeKB(filePath) {
  const stats = await stat(filePath);
  return stats.size / 1024;
}

/**
 * Main conversion process
 */
async function main() {
  console.log('🔄 Starting WebP conversion...\n');
  
  // Ensure output directory exists
  try {
    await mkdir(outputDir, { recursive: true });
  } catch (error) {
    // Directory might already exist
  }
  
  // Find all PNG/JPG images
  const imageFiles = await scanDirectory(imagesDir);
  
  if (imageFiles.length === 0) {
    console.log('ℹ️  No PNG or JPG images found in /images directory');
    return;
  }
  
  console.log(`📦 Found ${imageFiles.length} images to convert\n`);
  
  const results = {
    success: [],
    failed: [],
    oversized: []
  };
  
  // Convert each image
  for (const inputPath of imageFiles) {
    const relativePath = inputPath.replace(imagesDir, '').substring(1);
    const outputPath = join(outputDir, relativePath.replace(/\.(png|jpg|jpeg)$/i, '.webp'));
    
    // Ensure output subdirectory exists
    await mkdir(dirname(outputPath), { recursive: true });
    
    const originalSizeKB = await getFileSizeKB(inputPath);
    const converted = await convertToWebP(inputPath, outputPath);
    
    if (!converted) {
      results.failed.push(relativePath);
      continue;
    }
    
    const webpSizeKB = await getFileSizeKB(outputPath);
    const savings = ((originalSizeKB - webpSizeKB) / originalSizeKB * 100).toFixed(1);
    
    const isHero = basename(inputPath).includes('hero') || basename(inputPath).includes('banner');
    const maxSize = isHero ? MAX_HERO_SIZE_KB : MAX_OTHER_SIZE_KB;
    
    const status = webpSizeKB > maxSize ? '⚠️ ' : '✅';
    console.log(`${status} ${relativePath}`);
    console.log(`   ${originalSizeKB.toFixed(2)} KB → ${webpSizeKB.toFixed(2)} KB (${savings}% reduction)`);
    
    if (webpSizeKB > maxSize) {
      results.oversized.push({
        file: relativePath.replace(/\.(png|jpg|jpeg)$/i, '.webp'),
        size: webpSizeKB,
        limit: maxSize
      });
    }
    
    results.success.push({
      original: relativePath,
      webp: relativePath.replace(/\.(png|jpg|jpeg)$/i, '.webp'),
      originalSizeKB,
      webpSizeKB,
      savings: parseFloat(savings)
    });
  }
  
  // Summary
  console.log('\n═══════════════════════════════════════════════');
  console.log('📊 CONVERSION SUMMARY');
  console.log('═══════════════════════════════════════════════\n');
  
  console.log(`✅ Successfully converted: ${results.success.length} images`);
  console.log(`❌ Failed: ${results.failed.length} images`);
  console.log(`⚠️  Still oversized: ${results.oversized.length} images\n`);
  
  if (results.success.length > 0) {
    const avgSavings = results.success.reduce((sum, r) => sum + r.savings, 0) / results.success.length;
    const totalOriginalMB = results.success.reduce((sum, r) => sum + r.originalSizeKB, 0) / 1024;
    const totalWebPMB = results.success.reduce((sum, r) => sum + r.webpSizeKB, 0) / 1024;
    
    console.log(`📉 Average file size reduction: ${avgSavings.toFixed(1)}%`);
    console.log(`💾 Total size: ${totalOriginalMB.toFixed(2)} MB → ${totalWebPMB.toFixed(2)} MB\n`);
  }
  
  if (results.oversized.length > 0) {
    console.log('⚠️  WARNING: Some WebP files still exceed size limits:');
    results.oversized.forEach(({ file, size, limit }) => {
      console.log(`   ${file}: ${size.toFixed(2)} KB (limit: ${limit} KB)`);
    });
    console.log('\n💡 Consider reducing quality or dimensions for these images.\n');
  }
  
  console.log(`📁 WebP images saved to: ${outputDir.replace(rootDir, '.')}/\n`);
  
  if (results.success.length > 0) {
    console.log('Next steps:');
    console.log('1. Review images in /images-webp/');
    console.log('2. Move approved WebP files to /public/images/');
    console.log('3. Update image references in .astro files');
    console.log('4. Run `npm run images:check` to validate sizes');
  }
  
  process.exit(results.failed.length > 0 ? 1 : 0);
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
