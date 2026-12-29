import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const files = readdirSync('src', { recursive: true })
  .filter(name => /\.tsx?$/.test(name))
  .map(name => join('src', name));
const source = [...files, 'index.html'].map(file => readFileSync(file, 'utf8')).join('\n');
const paths = new Set([...source.matchAll(/(?:href=|src=|resume:\s*)["']([/#][^"']*)["']/g)].map(m => m[1]));
const ids = new Set([...source.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]));
// Journey renders anchors from the experience and achievement records.
const portfolio = readFileSync('src/data/portfolio.ts', 'utf8');
const journey = portfolio.slice(portfolio.indexOf('experience: ['), portfolio.indexOf('toolkit: ['));
for (const [, id] of journey.matchAll(/\bid:\s*['"]([^'"]+)['"]/g)) ids.add('journey-' + id);
for (const path of paths) {
  const valid = path.startsWith('#')
    ? path === '#' || ids.has(path.slice(1).split('/')[0])
    : path.startsWith('/src/') ? existsSync(path.slice(1)) : existsSync(join('public', path));
  if (!valid) {
    console.error('Missing target', path);
    process.exitCode = 1;
  }
}
console.log('Checked', paths.size, 'static local links and assets.');

if (process.argv.includes('--external')) {
  const data = readFileSync('src/data/portfolio.ts', 'utf8');
  const urls = new Set([...data.matchAll(/['"](https:\/\/[^'"]+)['"]/g)].map(m => m[1]));
  for (const url of urls) {
    try {
      const result = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(8000) });
      if ([404, 410].includes(result.status)) process.exitCode = 1;
      console.log(result.status, url);
    } catch {
      console.warn('Unverified', url);
    }
  }
}
