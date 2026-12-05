#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const instructionsPath = path.join(__dirname, '..', 'ai-instructions.md');
const targetPath = path.join(process.cwd(), 'ai-instructions.md');

console.log('\n🤖 Extracting swehrley CSS framework AI rules...');

try {
  const instructions = fs.readFileSync(instructionsPath, 'utf8');
  
  if (fs.existsSync(targetPath)) {
    console.log('📝 Found existing ai-instructions.md file. Overwriting with latest version...');
  } else {
    console.log('✨ Copying ai-instructions.md to your project root...');
  }

  fs.writeFileSync(targetPath, instructions);

  console.log('\n✅ Success! `ai-instructions.md` has been copied to your project root.');
  console.log('   Reference it in chat (@ai-instructions.md) or link it from AGENTS.md, CLAUDE.md, .cursor/rules, or .github/copilot-instructions.md.\n');

} catch (err) {
  console.error('\n❌ Failed to copy AI instructions:', err.message);
  process.exit(1);
}
