import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { featured, additional } from './src/projects.js';

test('the catalog contains the 10 verified projects, with the three case studies featured', () => {
  const projects = [...featured, ...additional];
  assert.deepEqual(featured.map(({ id }) => id), ['rafed', 'octopuspro', 'powerfull']);
  assert.equal(projects.length, 10);
  assert.equal(new Set(projects.map(({ id }) => id)).size, 10);
  assert.ok(projects.some(({ id }) => id === 'vehicle-renting-system'));
  assert.ok(projects.every(({ id, name }) => /^[a-z0-9-]+$/.test(id) && !/rentality|misbah/i.test(name)));
});

test('legacy paths stay on the Pages site and get routed by the React app', () => {
  const script = readFileSync(new URL('./public/404.html', import.meta.url), 'utf8').match(/<script>([\s\S]+)<\/script>/)[1];
  const redirect = (pathname) => {
    let destination;
    runInNewContext(script, { location: { pathname, replace: (value) => { destination = value; } } });
    return destination;
  };
  assert.equal(redirect('/Portofolio/projects/power-bank-rental-platform/'), '/Portofolio/?legacy-project=power-bank-rental-platform');
  assert.equal(redirect('/Portofolio/unknown'), '/Portofolio/#case-studies');
  assert.equal(redirect('/Portofolio/projects/https://example.com'), '/Portofolio/#case-studies');
});
