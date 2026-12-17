import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/Portofolio/',
  publicDir: false,
  esbuild: { jsx: 'automatic' },
  plugins: [{
    name: 'pages-static-files',
    apply: 'build',
    generateBundle() {
      for (const fileName of ['404.html']) {
        const source = readFileSync(new URL('./public/' + fileName, import.meta.url), 'utf8');
        this.emitFile({ type: 'asset', fileName, source });
      }
      this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' });
    },
  }],
});
