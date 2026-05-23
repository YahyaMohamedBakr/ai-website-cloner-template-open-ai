#!/usr/bin/env node

const BASE_URL = process.argv[2];
if (!BASE_URL) {
  console.error('Usage: node scripts/download-assets.mjs <base-url>');
  process.exit(1);
}

async function downloadFile(url, outputPath) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${url}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  const { writeFileSync, mkdirSync } = await import('node:fs');
  const { dirname } = await import('node:path');
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, buffer);
  console.log(`  Downloaded: ${outputPath}`);
}

async function batchDownload(urls, concurrency = 4) {
  const results = [];
  for (let i = 0; i < urls.length; i += concurrency) {
    const batch = urls.slice(i, i + concurrency);
    const batchResults = await Promise.allSettled(
      batch.map(({ url, path }) => downloadFile(url, path))
    );
    results.push(...batchResults);
  }
  return results;
}

console.log(`Downloading assets from ${BASE_URL}...`);
console.log('Provide asset URLs as JSON array of { url, path } via stdin.');
