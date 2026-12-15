import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const html = readFileSync('out/index.html', 'utf8');
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const pagesURL = new URL(base + '/', 'https://example.org');
const assets = new Set();

function checkPath(target) {
  const url = new URL(target, pagesURL);
  if (url.origin !== pagesURL.origin) return;
  assert(url.pathname.startsWith(pagesURL.pathname), 'Outside the site base path: ' + url.pathname);
  if (url.hash) assert(html.includes('id="' + url.hash.slice(1) + '"'), 'Broken link: ' + target);
  if (url.pathname !== pagesURL.pathname) assets.add(url.pathname.slice(pagesURL.pathname.length));
}

assert.equal(html.match(/<h1\b/g)?.length, 1);
assert(!html.includes('placehold.co'));
for (const [, path] of html.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
  checkPath(path);
}
for (const id of ['biography', 'skills', 'experience', 'education', 'references', 'gallery', 'contact']) {
  checkPath('#' + id);
}
for (const art of ['izmir', 'king', 'trade']) checkPath(base + '/art/' + art + '.webp');
for (const path of assets) {
  const file = join('out', path);
  assert(statSync(file).size > 0, 'Empty export: ' + file);
  if (file.endsWith('.css')) {
    const urls = /url\((?:"([^"]+)"|'([^']+)'|([^)]*))\)/g;
    for (const [, doubleQuoted, singleQuoted, unquoted] of readFileSync(file, 'utf8').matchAll(urls)) {
      const src = doubleQuoted ?? singleQuoted ?? unquoted;
      if (!src.startsWith('data:')) checkPath(new URL(src, new URL(path, pagesURL)));
    }
  }
}
console.log('Verified section links and ' + assets.size + ' local files under ' + pagesURL.pathname);
