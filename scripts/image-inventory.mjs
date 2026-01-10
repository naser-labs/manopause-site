import { readdir, stat, writeFile, mkdir } from 'fs/promises';
import { join, extname, relative } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import sizeOf from 'image-size';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');
const imagesDir = join(rootDir, 'images');
const inventoryDir = join(rootDir, 'inventory');

async function getImageDimensions(filePath) {
  try {
    const dimensions = sizeOf(filePath);
    return {
      width: dimensions.width,
      height: dimensions.height,
      type: dimensions.type
    };
  } catch (error) {
    return { width: null, height: null, type: null };
  }
}

async function scanDirectory(dir) {
  const images = [];
  
  async function scan(currentDir) {
    const entries = await readdir(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = join(currentDir, entry.name);
      
      if (entry.isDirectory()) {
        await scan(fullPath);
      } else if (entry.isFile()) {
        const ext = extname(entry.name).toLowerCase();
        if (['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg'].includes(ext)) {
          const stats = await stat(fullPath);
          const dimensions = await getImageDimensions(fullPath);
          const relativePath = relative(imagesDir, fullPath);
          
          images.push({
            path: relativePath,
            filename: entry.name,
            extension: ext.slice(1),
            bytes: stats.size,
            sizeKB: (stats.size / 1024).toFixed(2),
            width: dimensions.width,
            height: dimensions.height,
            type: dimensions.type,
            orientation: getOrientation(dimensions.width, dimensions.height)
          });
        }
      }
    }
  }
  
  await scan(dir);
  return images;
}

function getOrientation(width, height) {
  if (!width || !height) return 'unknown';
  const ratio = width / height;
  if (ratio > 1.3) return 'wide';
  if (ratio < 0.75) return 'tall';
  return 'square';
}

async function generateInventory() {
  console.log('📸 Scanning images directory...');
  
  // Ensure inventory directory exists
  try {
    await mkdir(inventoryDir, { recursive: true });
  } catch (error) {
    // Directory might already exist
  }
  
  const images = await scanDirectory(imagesDir);
  
  console.log(`✓ Found ${images.length} images`);
  
  // Generate JSON
  const jsonOutput = JSON.stringify(images, null, 2);
  await writeFile(join(inventoryDir, 'images.json'), jsonOutput, 'utf-8');
  console.log('✓ Generated inventory/images.json');
  
  // Generate Markdown
  let markdown = '# Image Inventory\n\n';
  markdown += `Generated: ${new Date().toISOString()}\n\n`;
  markdown += `Total images: ${images.length}\n\n`;
  
  // Summary stats
  const totalSize = images.reduce((sum, img) => sum + img.bytes, 0);
  const avgSize = totalSize / images.length;
  markdown += `## Summary\n\n`;
  markdown += `- Total size: ${(totalSize / 1024 / 1024).toFixed(2)} MB\n`;
  markdown += `- Average size: ${(avgSize / 1024).toFixed(2)} KB\n`;
  markdown += `- Largest: ${Math.max(...images.map(i => i.bytes / 1024)).toFixed(2)} KB\n`;
  markdown += `- Smallest: ${Math.min(...images.map(i => i.bytes / 1024)).toFixed(2)} KB\n\n`;
  
  // Table
  markdown += `## Images\n\n`;
  markdown += `| Filename | Size (KB) | Dimensions | Orientation | Type |\n`;
  markdown += `|----------|-----------|------------|-------------|------|\n`;
  
  images.sort((a, b) => a.filename.localeCompare(b.filename));
  
  for (const img of images) {
    const dims = img.width && img.height ? `${img.width}×${img.height}` : 'unknown';
    markdown += `| ${img.filename} | ${img.sizeKB} | ${dims} | ${img.orientation} | ${img.type || img.extension} |\n`;
  }
  
  await writeFile(join(inventoryDir, 'images.md'), markdown, 'utf-8');
  console.log('✓ Generated inventory/images.md');
  
  console.log('\n✅ Inventory complete');
}

generateInventory().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});
