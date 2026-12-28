import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { featured, additional } from './src/projects.js';

test('the catalog has unique project IDs, with the three case studies featured', () => {
  const projects = [...featured, ...additional];
  assert.deepEqual(featured.map(({ id }) => id), ['rafed', 'octopuspro', 'powerfull']);
  assert.equal(projects.length, 17);
  assert.equal(new Set(projects.map(({ id }) => id)).size, 17);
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

test('each project has enough copy for its detail page and linked sources use HTTPS', async () => {
  const { catalog, archiveNotes } = await import('./src/projects.js');
  for (const p of catalog) {
    const paragraphs = archiveNotes[p.id] || [p.contribution || p.flow, p.decision || p.detail];
    assert.ok(p.description || p.summary, p.id);
    assert.ok(paragraphs.every(text => text?.length > 40), p.id);
    for (const link of p.links || []) assert.equal(new URL(link.href).protocol, 'https:');
  }
});

test('the screenshot galleries have desktop and mobile variants', () => {
  for (const [prefix, count] of [['blog', 13], ['pet', 3], ['daftar', 12], ['amna', 14], ['admin', 12]]) {
    for (let i = 0; i < count; i++) {
      for (const suffix of ['', 'm']) {
        const data = readFileSync(new URL('./src/screens/' + prefix + i + suffix + '.webp', import.meta.url));
        assert.equal(data.toString('ascii', 8, 12), 'WEBP');
      }
    }
  }
});

test('the contact form preserves the EmailJS reply address and template fields', async () => {
  const { templateParams } = await import('./src/contact.js');
  const fields = new URLSearchParams({name:' Demo ', email:'demo@example.test', message:' أهلاً '});
  assert.deepEqual(templateParams(fields), {
    from_name:'Demo', from_email:'demo@example.test', reply_to:'demo@example.test', message:'أهلاً'
  });
  for (const key of ['name','email','message']) {
    const invalid = new URLSearchParams(fields);
    invalid.set(key, '   ');
    assert.equal(templateParams(invalid), null);
  }
});
