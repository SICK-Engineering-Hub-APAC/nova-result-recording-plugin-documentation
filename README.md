# Nova Result Recording Documentation

SICK end-user manual for Nova Result Recording, a Nova Result plugin running directly on a SICK Inspector camera. Application version: **1.0.0**. Documentation version: **1.0.0**.

## Published Manual

https://sick-engineering-hub-apac.github.io/nova-result-recording-plugin-documentation/usage-manual/index.html

[Download the application from SICK AppPool](https://apppool.cloud.sick.com/publications/991dfe04-cce9-4e02-bb4d-2690716af617).

## Contents

The eight HTML chapters cover setup, every CSV setting, source selection, daily recording and monitoring, downloads, data care, troubleshooting and an operator checklist. They use the SICK branding and chapter/sidebar structure of the reference manual, with responsive tables, print styling and linked screenshots.

- [usage-manual/index.html](usage-manual/index.html): manual entry point; works directly from disk.
- [usage-manual/assets](usage-manual/assets): shared styles, navigation, SICK logos, original screenshots and readable panel crops.
- [docs/source-review.md](docs/source-review.md): maintainer evidence and screenshot caveats, not published in the site artifact.
- [tools/check-site.mjs](tools/check-site.mjs): HTML, links, images and metadata validation.
- [tools/prepare-images.mjs](tools/prepare-images.mjs): reproducible panel crops from the supplied originals.
- [tools/build-site.mjs](tools/build-site.mjs): builds only public content into `_site/`.
- [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml): pull-request validation and version-tag deployment.

## Validate and Build

Requires Node.js 22 or later. No runtime framework, external fonts, CDN, or server is required to read the manual.

```bash
npm ci --ignore-scripts
npm run check
npm run build
```

Open [usage-manual/index.html](usage-manual/index.html) locally, or open the generated `_site/usage-manual/index.html`. For changed original screenshots, run `node tools/prepare-images.mjs` before validation; this updates panel crops and intrinsic image dimensions.

## Publish a Release

GitHub Pages must use **GitHub Actions** as its source. Deployment runs on a pushed `v*` tag or a manual workflow dispatch, not every push to `main`. The tag version must equal the package version. Never replace an already published version tag.

```bash
npm run build
git add README.md index.html usage-manual tools docs package.json package-lock.json .gitignore .github
git commit -m "Publish Nova Result Recording user manual 1.0.0"
git tag -a v1.0.0 -m "Nova Result Recording documentation 1.0.0"
git push origin main
git push origin v1.0.0
```

Check the deployment workflow result and the exact published manual URL. A pushed tag alone does not prove deployment succeeded.