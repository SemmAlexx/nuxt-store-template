# Nuxt Store — Wallet Product Preview

A historical Nuxt 2 / Vue 2 frontend prototype with thirteen wallet finishes,
reactive product imagery, light/dark color themes and sample image carousels.
The original application was already public in `dev`; this update brings a
reviewed version into the repository's default `main` branch.

![The running desktop product preview](docs/images/desktop-default.png)

**Portfolio status:** a locally verified frontend demonstration. There is no cart,
checkout, payment processing, inventory service, customer account or order backend.
Gallery names and captions are explicitly illustrative, not customer testimonials.

## What the implementation demonstrates

- Reusable Vue components for the header, finish selector, product display and galleries.
- Vuex state shared between the selected finish, product image and page colors.
- Native radio controls with pointer and keyboard selection.
- Thirteen existing product variants with local image assets.
- A Vue Slick Carousel integration and nested sample image galleries.
- A product-picker layout checked at 320, 390, 768 and 1440 pixels.
- Static generation, a loopback-only preview and reproducible browser checks.

The update preserves the original product assets and Vue 2 architecture. It removes
generated build/editor files from the current source tree, replaces outdated native
Sass tooling with the existing Dart Sass path, labels demo content and fixes the
keyboard selector, narrow-screen layout and header navigation.

## Run the local preview

The recorded environment is Node.js 26.7.0 and npm 11.19.0. Other Node versions
were not qualified in this update. Use the reviewed lockfile:

```sh
npm ci --ignore-scripts
npm run generate
npm run preview:static
```

Open `http://127.0.0.1:4401`. The preview serves the generated `dist/` directory
using Node's standard HTTP module and binds to loopback. No API key, external
account or backend is required.

Select a finish, use the keyboard arrow keys in the selector, then open the sample
gallery and move its outer carousel. See the [demo walkthrough](docs/DEMO.md) and
[verification notes](docs/VERIFICATION.md) for exact scope.

## Browser checks

```sh
npx playwright install chromium
npm test
```

Build with `npm run generate` first. The eight browser checks cover product state,
all thirteen choices, keyboard interaction, header anchors, carousel controls and
the four viewport widths. External browser requests are blocked during the tests.
Screenshots are real Chromium captures of the running static app; no visual
regression baseline or complete accessibility certification is claimed.

## Source map

| Location | Responsibility |
| --- | --- |
| `pages/index.vue` | Page composition, theme animation, demo label and layout |
| `store/main.js` | Shared finish/theme state |
| `components/sidebar/` | Finish controls |
| `components/product/` | Product image variants |
| `components/reviews/` | Sample carousel presentation |
| `assets/` | Existing images, font files and styles |
| `scripts/serve-demo.mjs` | Local static preview |
| `tests/portfolio.spec.js` | Browser regression checks |

## Legacy dependency status

Nuxt 2 reached end of life and no longer receives community security patches.
See the [official Nuxt 2 notice](https://nuxt.com/docs/2.x/getting-started/deployment-targets).
This snapshot retains Nuxt 2 / Vue 2 as a historical engineering example. It is
**not a production commerce starter** and the Nuxt development/SSR server should
not be exposed as a public service from this snapshot.

Compatible dependency fixes reduced the audit findings, but unresolved legacy
advisories remain, including high and critical reports. Exact counts are recorded
in [verification notes](docs/VERIFICATION.md). A supported-framework migration and
new security qualification would be separate work; a successful local build is
not a security clearance.

## Rights and provenance

No project-wide open-source license has been selected. Third-party components
retain their licenses; the Kanit font's original embedded copyright notices and
full SIL OFL are preserved. Original image provenance and commercial reuse rights
have not been independently established. See [third-party notices](THIRD_PARTY_NOTICES.md).

The [previous scaffold README](docs/ORIGINAL_README.md) is retained as historical
documentation. Its generic deployment instructions do not qualify a current release.
