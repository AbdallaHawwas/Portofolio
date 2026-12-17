# Abdullah Hawwas · Portfolio

React and Vite portfolio for an engineer working across web products, booking platforms and mobile apps. Featured work is separated from the broader project archive. Illustrations are explanatory visuals, not screenshots of employer systems.

## Local development

Use Node 22.12 or newer (CI uses Node 24).

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

Vite uses the GitHub Pages repository path `/Portofolio/`. The built output is `dist/`. Project sections use anchors so they can be bookmarked on static hosting. `public/404.html` redirects old supported project links.

## GitHub Pages

`.github/workflows/deploy.yml` builds and tests every branch push and pull requests to `main`. Only a build of `main` publishes to the `github-pages` environment. The repository's Pages source should remain **GitHub Actions**. See [GitHub's Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

Review the branch before merging. No third-party credentials are required to build or deploy. The site doesn't publish a downloadable CV.

## Project content and images

Add an entry to the central project list when its title, role and source are confirmed. Keep official product references separate from personal contributions. Use only approved screenshots; remove customer data and private system details before publishing.
