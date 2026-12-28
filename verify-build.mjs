import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { catalog } from './src/projects.js';

for (const path of ['', ...catalog.map(p => 'projects/' + p.id + '/')]) {
  const html = readFileSync('dist/' + path + 'index.html', 'utf8');
  const assets = [...html.matchAll(/(?:href|src)="([^"]+)"/g)];
  assert.ok(assets.length >= 3, path);
  for (const [,url] of assets) {
    assert.ok(url.startsWith('/Portofolio/assets/'), url);
    assert.ok(existsSync('dist/' + url.slice('/Portofolio/'.length)), url);
  }
}
assert.ok(existsSync('dist/404.html'));
assert.ok(existsSync('dist/.nojekyll'));
console.log('Checked the home page and ' + catalog.length + ' static project routes.');
