import { readFile, writeFile, rename, readdir } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { glob } from 'glob';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');
const imagesDir = join(rootDir, 'images');
const inventoryDir = join(rootDir, 'inventory');

const FILE_EXTENSIONS = ['astro', 'html', 'md', 'mdx', 'css', 'js', 'ts', 'tsx', 'jsx', 'json'];

async function findReferences(oldFilename) {
  const references = [];
  const patterns = FILE_EXTENSIONS.map(ext => `**/*.${ext}`);
  
  for (const pattern of patterns) {
    const files = await glob(pattern, {
      cwd: rootDir,
      ignore: ['node_modules/**', 'dist/**', '.git/**', 'inventory/**']
    });
    
    for (const file of files) {
      const fullPath = join(rootDir, file);
      const content = await readFile(fullPath, 'utf-8');
      
      if (content.includes(oldFilename)) {
        references.push({ file, content });
      }
    }
  }
  
  return references;
}

async function updateReferences(oldFilename, newFilename) {
  const references = await findReferences(oldFilename);
  const updated = [];
  
  for (const ref of references) {
    const fullPath = join(rootDir, ref.file);
    const newContent = ref.content.replaceAll(oldFilename, newFilename);
    await writeFile(fullPath, newContent, 'utf-8');
    updated.push(ref.file);
  }
  
  return updated;
}

async function applyRenames() {
  console.log('🔄 Applying rename mapping...\n');
  
  // Read mapping
  const mappingJson = await readFile(join(inventoryDir, 'rename-proposal.json'), 'utf-8');
  const mapping = JSON.parse(mappingJson);
  
  const results = {
    renamed: [],
    updated: [],
    failed: []
  };
  
  const rollback = {};
  
  // Process each rename
  for (const [oldName, newName] of Object.entries(mapping)) {
    try {
      console.log(`Processing: ${oldName} → ${newName}`);
      
      const oldPath = join(imagesDir, oldName);
      const newPath = join(imagesDir, newName);
      
      // Find and update references first
      const updatedFiles = await updateReferences(oldName, newName);
      
      if (updatedFiles.length > 0) {
        console.log(`  ✓ Updated ${updatedFiles.length} file(s)`);
        results.updated.push(...updatedFiles);
      }
      
      // Rename the file
      await rename(oldPath, newPath);
      console.log(`  ✓ Renamed file\n`);
      
      results.renamed.push({ oldName, newName });
      rollback[newName] = oldName;
      
    } catch (error) {
      console.error(`  ❌ Failed: ${error.message}\n`);
      results.failed.push({ oldName, newName, error: error.message });
    }
  }
  
  // Save rollback mapping
  await writeFile(
    join(inventoryDir, 'rename-rollback.json'),
    JSON.stringify(rollback, null, 2),
    'utf-8'
  );
  console.log('\n✓ Generated inventory/rename-rollback.json');
  
  // Validate no broken references
  console.log('\n🔍 Validating references...');
  const allImages = await readdir(imagesDir);
  let brokenRefs = 0;
  
  for (const [oldName] of Object.entries(mapping)) {
    const refs = await findReferences(oldName);
    if (refs.length > 0) {
      console.error(`⚠️  Still ${refs.length} reference(s) to old name: ${oldName}`);
      brokenRefs += refs.length;
    }
  }
  
  if (brokenRefs > 0) {
    console.error(`\n⚠️  Found ${brokenRefs} broken reference(s) - check manually`);
  } else {
    console.log('✓ No broken references found');
  }
  
  // Generate summary
  let summary = '# Rename Summary\n\n';
  summary += `Executed: ${new Date().toISOString()}\n\n`;
  summary += `## Results\n\n`;
  summary += `- ✅ Renamed: ${results.renamed.length}\n`;
  summary += `- 📝 Files updated: ${new Set(results.updated).size}\n`;
  summary += `- ❌ Failed: ${results.failed.length}\n`;
  
  if (results.failed.length > 0) {
    summary += `\n## Failed Renames\n\n`;
    for (const fail of results.failed) {
      summary += `- ${fail.oldName} → ${fail.newName}: ${fail.error}\n`;
    }
  }
  
  summary += `\n## Rollback\n\n`;
  summary += `To rollback, use the mapping in \`inventory/rename-rollback.json\`\n`;
  
  await writeFile(join(inventoryDir, 'rename-summary.md'), summary, 'utf-8');
  
  console.log('\n✅ Rename complete');
  console.log(`   Renamed: ${results.renamed.length} images`);
  console.log(`   Updated: ${new Set(results.updated).size} files`);
  
  if (results.failed.length > 0) {
    console.error(`\n⚠️  ${results.failed.length} renames failed - check rename-summary.md`);
    process.exit(1);
  }
}

applyRenames().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});
