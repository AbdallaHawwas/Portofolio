import { catalog } from './src/projects.js';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/Portofolio/',
  publicDir: false,
  esbuild: { jsx: 'automatic' },
  plugins: [{
    name: 'pages-static-files',
    apply: 'build',
    enforce: "post",
    generateBundle(_, bundle) {
      const html = bundle["index.html"].source;
      for (const {id,name} of catalog) {
        this.emitFile({ type: "asset", fileName: `projects/${id}/index.html`, source: html.replace(/<title>.*<\/title>/, `<title>${name} | Abdullah Hawwas</title>`) });
      }
      for (const fileName of ['404.html']) {
        const source = readFileSync(new URL('./public/' + fileName, import.meta.url), 'utf8');
        this.emitFile({ type: 'asset', fileName, source });
      }
      this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' });
    },
  }],
});
