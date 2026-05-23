/**
 * validate-output.mjs
 *
 * Verifies the output/ directory has the correct structure.
 * Run via: npm run build
 */

import { existsSync, readdirSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const output = join(root, 'output');

const required = [
  'pages/index.html',
  'pages/sections/',
  'css/styles.css',
  'css/components/',
  'js/main.js',
  'assets/images/',
  'assets/videos/',
  'assets/fonts/',
  'assets/icons/',
  'assets/seo/',
];

let allGood = true;

for (const path of required) {
  const full = join(output, path);
  const exists = existsSync(full);
  const isDir = path.endsWith('/');

  if (!exists) {
    console.error(`  MISSING: output/${path}`);
    allGood = false;
  } else if (isDir && !statSync(full).isDirectory()) {
    console.error(`  NOT A DIR: output/${path}`);
    allGood = false;
  } else if (!isDir && statSync(full).isDirectory()) {
    console.error(`  IS A DIR (should be file): output/${path}`);
    allGood = false;
  } else {
    console.log(`  OK: output/${path}`);
  }
}

if (allGood) {
  console.log('\n✓ Output structure is valid.\n');
  process.exit(0);
} else {
  console.error('\n✗ Output structure has errors.\n');
  process.exit(1);
}
