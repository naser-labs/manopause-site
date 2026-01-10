import { readFile, writeFile } from 'fs/promises';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');
const inventoryDir = join(rootDir, 'inventory');

const CATEGORIES = {
  stone: 'metaphor',
  balance: 'metaphor',
  ocean: 'calm',
  calm: 'calm',
  door: 'boundaries',
  hallway: 'guidance',
  tree: 'resilience',
  roots: 'resilience',
  journal: 'reflection',
  tools: 'tools',
  chairs: 'relationships',
  dialogue: 'relationships',
  study: 'learning',
  desk: 'learning',
  room: 'calm',
  dusk: 'calm',
  quiet: 'calm'
};

function extractConcept(filename) {
  const lower = filename.toLowerCase();
  
  // Extract from descriptive filename
  if (lower.includes('balanced_stone')) return { category: 'metaphor', concept: 'stone-balance' };
  if (lower.includes('calm_ocean')) return { category: 'calm', concept: 'ocean-dawn' };
  if (lower.includes('closed_door')) return { category: 'boundaries', concept: 'door-threshold' };
  if (lower.includes('hallway')) return { category: 'guidance', concept: 'hallway-path' };
  if (lower.includes('tree') && lower.includes('roots')) return { category: 'resilience', concept: 'tree-roots' };
  if (lower.includes('journal')) return { category: 'reflection', concept: 'journal-desk' };
  if (lower.includes('tools')) return { category: 'tools', concept: 'tools-organized' };
  if (lower.includes('two_empty_chairs')) return { category: 'relationships', concept: 'chairs-dialogue' };
  if (lower.includes('quiet_well-lit_study')) return { category: 'learning', concept: 'study-desk-warm' };
  if (lower.includes('quiet_room')) return { category: 'calm', concept: 'room-dusk-window' };
  
  // Fallback
  return { category: 'unknown', concept: 'unknown' };
}

function generateNewName(image, index) {
  const { category, concept } = extractConcept(image.filename);
  const orientation = image.orientation || 'unknown';
  const width = image.width || '0000';
  const ext = image.extension;
  
  // If multiple images of same concept, add variant number
  const variantSuffix = '';
  
  return `${category}-${concept}-${orientation}--${width}${variantSuffix}.${ext}`;
}

function deduplicateNames(proposals) {
  const counts = new Map();
  
  return proposals.map(proposal => {
    const baseName = proposal.newName;
    const count = counts.get(baseName) || 0;
    counts.set(baseName, count + 1);
    
    if (count > 0) {
      const parts = baseName.split('.');
      const ext = parts.pop();
      const nameWithoutExt = parts.join('.');
      proposal.newName = `${nameWithoutExt}-v${count + 1}.${ext}`;
    }
    
    return proposal;
  });
}

async function proposeRenames() {
  console.log('📝 Proposing rename mapping...');
  
  // Read inventory
  const inventoryJson = await readFile(join(inventoryDir, 'images.json'), 'utf-8');
  const images = JSON.parse(inventoryJson);
  
  // Generate proposals
  let proposals = images.map((image, index) => {
    const newName = generateNewName(image, index);
    const notes = [];
    
    if (newName.includes('unknown')) {
      notes.push('⚠️ NEEDS REVIEW - unclear concept from filename');
    }
    
    if (image.bytes > 450 * 1024) {
      notes.push('⚠️ Large file - consider optimization');
    }
    
    if (image.extension === 'png' && image.bytes > 200 * 1024) {
      notes.push('💡 Consider converting to webp');
    }
    
    return {
      oldName: image.filename,
      oldPath: image.path,
      newName: newName,
      sizeKB: image.sizeKB,
      dimensions: image.width && image.height ? `${image.width}×${image.height}` : 'unknown',
      orientation: image.orientation,
      notes: notes.join(', ')
    };
  });
  
  // Deduplicate
  proposals = deduplicateNames(proposals);
  
  // Generate JSON mapping
  const mapping = {};
  proposals.forEach(p => {
    mapping[p.oldName] = p.newName;
  });
  
  await writeFile(
    join(inventoryDir, 'rename-proposal.json'),
    JSON.stringify(mapping, null, 2),
    'utf-8'
  );
  console.log('✓ Generated inventory/rename-proposal.json');
  
  // Generate Markdown report
  let markdown = '# Image Rename Proposal\n\n';
  markdown += `Generated: ${new Date().toISOString()}\n\n`;
  markdown += `⚠️ **This is a DRY RUN** - no files have been renamed yet.\n\n`;
  markdown += `## Review Instructions\n\n`;
  markdown += `1. Review the mapping below\n`;
  markdown += `2. Edit \`inventory/rename-proposal.json\` if you want different names\n`;
  markdown += `3. Run \`npm run images:apply\` to execute the rename\n\n`;
  
  markdown += `## Proposed Renames\n\n`;
  markdown += `| Old Name | New Name | Size (KB) | Dimensions | Notes |\n`;
  markdown += `|----------|----------|-----------|------------|-------|\n`;
  
  for (const p of proposals) {
    markdown += `| ${p.oldName} | ${p.newName} | ${p.sizeKB} | ${p.dimensions} | ${p.notes || '—'} |\n`;
  }
  
  await writeFile(join(inventoryDir, 'rename-proposal.md'), markdown, 'utf-8');
  console.log('✓ Generated inventory/rename-proposal.md');
  
  const needsReview = proposals.filter(p => p.notes.includes('NEEDS REVIEW'));
  if (needsReview.length > 0) {
    console.log(`\n⚠️  ${needsReview.length} images need manual review`);
    console.log('Check inventory/rename-proposal.md for details');
  }
  
  console.log('\n✅ Proposal complete - review inventory/rename-proposal.md');
}

proposeRenames().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});
