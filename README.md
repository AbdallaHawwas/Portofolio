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

Vite uses the GitHub Pages repository path `/Portofolio/`. The built output is `dist/`. Vite emits one HTML entry per project under `projects/<id>/`. The build checks each route and its asset URLs. Home sections retain their anchors. `public/404.html` redirects old supported project links.

## GitHub Pages

`.github/workflows/deploy.yml` builds and tests every branch push and pull requests to `main`. Only a build of `main` publishes to the `github-pages` environment. The repository's Pages source should remain **GitHub Actions**. See [GitHub's Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

Review the branch before merging. No third-party credentials are required to build or deploy. The site doesn't publish a downloadable CV.

## Project content and images

Add an entry to the central project list when its title, role and source are confirmed. Keep official product references separate from personal contributions. Use only approved screenshots; remove customer data and private system details before publishing.

The Blog editor gallery shows the public luftborn frontend running locally with synthetic API responses. The Little Pet gallery shows local PHP templates. Both use original replacement art. Identical secondary pages share one capture. The image resizing example is a PNG returned by the local conversion route. AMNA shows a locally running Filament panel with fictional records and a generic avatar, plus isolated storefront components with synthetic data, followed by an independent shopping bag demo. Daftar shows the local React UI with a simulated API. No private repository code or live customer data is bundled. The remaining project artwork is illustrative.

To add a detail page, update `src/projects.js`, choose artwork in `src/Showcase.jsx` and update the catalog tests. Vite emits the route from the catalog automatically.

## Contact form

The main-only Pages job uses the existing github-pages secrets VUE_APP_EMAILJS_SERVICE_ID, VUE_APP_EMAILJS_TEMPLATE_ID and VUE_APP_EMAILJS_PUBLIC_KEY. PR builds receive no email configuration. For local testing, set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY in .env.local and restart Vite. Use only browser-safe public values. The EmailJS template receives from_name, from_email, reply_to and message.
