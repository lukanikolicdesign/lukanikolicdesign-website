# Luka Nikolic Design Portfolio

[![Astro 7](https://img.shields.io/badge/Astro-7-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Configured-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-84cc16?style=for-the-badge)](./LICENSE)

Personal UI/UX design portfolio built with Astro.

This is Luka Nikolic's web design portfolio, featuring selected work across websites, e-commerce, dashboards, and design systems.

It includes:

- a polished portfolio homepage
- a dedicated Works page with pagination
- case study pages for Recon, Casper, PrimeStyle, and MV Augusta
- About and Resume pages
- light and dark mode with a persistent header icon toggle
- cookie consent banner with saved preferences and a footer re-open action
- self-hosted tool logos on the Resume page
- Privacy, Terms, and 404 pages
- a dedicated Cookie Policy page
- shared header/footer/navigation
- Astro-optimized responsive portfolio images
- MDX support
- sitemap generation
- Open Graph and Twitter meta tags
- structured data defaults
- Netlify and Vercel config

## Tech Stack

- Astro 7
- Tailwind CSS 4 via Vite plugin
- MDX
- `@fontsource-variable/manrope`

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Site Setup

The main site settings live in:

- [src/config/site.ts](./src/config/site.ts)

Update this file when configuring the site:

- `name`
- `title`
- `description`
- `email`
- `authorName`
- `authorRole`
- social links

Set your production domain with an environment variable before publishing:

- `SITE_URL=https://your-domain.com`
- or `PUBLIC_SITE_URL=https://your-domain.com`

This keeps canonical URLs, `robots.txt`, and the sitemap aligned without editing source for each environment.

## SEO

The site includes:

- canonical URLs
- meta descriptions
- keyword meta
- Open Graph tags
- Twitter card tags
- sitemap generation
- dynamic `robots.txt`
- JSON-LD structured data defaults
- `noindex` handling for the 404 page

Main SEO files:

- [src/layouts/Layout.astro](./src/layouts/Layout.astro)
- [astro.config.mjs](./astro.config.mjs)
- [src/pages/robots.txt.ts](./src/pages/robots.txt.ts)
- [public/og-image.svg](./public/og-image.svg)

## Cookies and Consent

The site includes a client-side cookie consent system with:

- a bottom banner for first visit consent
- a preferences modal with essential, analytics, and marketing categories
- saved consent in `localStorage` under `luka-cookie-consent`
- a footer `Cookie Preferences` button for reopening the modal
- a `Cookies` policy page at `/cookies`

The site also saves the visitor's color theme in `localStorage` under `luka-theme`.

### How consent works

- Essential storage is always active because it remembers theme and consent choices.
- Analytics and marketing are optional categories and default to off until the visitor opts in.
- The consent UI works even if no analytics or marketing tools are connected yet.

### Client API

The consent script exposes `window.lukaCookieConsent` in the browser:

```js
window.lukaCookieConsent.getConsent();
window.lukaCookieConsent.hasConsent();
window.lukaCookieConsent.canUse('analytics');
window.lukaCookieConsent.canUse('marketing');
window.lukaCookieConsent.openPreferences();
```

Whenever a visitor updates their preferences, the site dispatches:

```js
window.addEventListener('luka:cookieConsentChanged', (event) => {
  console.log(event.detail);
});
```

### Hooking in analytics or marketing scripts

Only load optional third-party scripts after checking consent. Example:

```html
<script>
  if (window.lukaCookieConsent?.canUse('analytics')) {
    // load your analytics script here
  }

  window.addEventListener('luka:cookieConsentChanged', (event) => {
    if (event.detail.analytics) {
      // load or re-enable analytics here
    }
  });
</script>
```

If you add a new provider, also update:

- [src/pages/cookies.astro](./src/pages/cookies.astro)
- [src/pages/privacy.astro](./src/pages/privacy.astro)
- banner/modal copy in [public/cookie-consent.js](./public/cookie-consent.js)

## Content and Pages

Site behavior:

- the site respects the visitor's system color scheme by default
- the header includes an icon-only theme toggle for switching between light and dark mode
- the selected theme is saved in `localStorage`

Main pages:

- `/`
- `/about`
- `/resume`
- `/work`
- `/work/recon`
- `/work/casper`
- `/work/primestyle`
- `/work/mv-augusta`
- `/privacy`
- `/cookies`
- `/terms`
- `/404`

The work section contains four completed case studies: Recon, Casper, PrimeStyle, and MV Augusta.

## Images and Assets

Portfolio images live in:

- [src/assets/images](./src/assets/images)

Tool logos live in:

- [src/assets/logos](./src/assets/logos)

Notes:

- Portfolio and case study screenshots use Astro's image pipeline for responsive optimized output.
- Tool logos are self-hosted SVGs.
- `public/` is reserved for files that should be served as-is, such as favicons and the Open Graph image.
- Cookie consent assets live in [public/cookie-consent.js](./public/cookie-consent.js) and [public/cookie-consent.css](./public/cookie-consent.css).

## Deployment

Included config:

- [netlify.toml](./netlify.toml)
- [vercel.json](./vercel.json)

If you only deploy to one platform, delete the other config file before wiring up CI so platform auto-detection stays predictable.

## License

This project is licensed under the [MIT License](./LICENSE).

## Notes

- Keep project copy and images aligned with the case studies shown on the site.
- Set `SITE_URL` or `PUBLIC_SITE_URL` before deploying so SEO URLs do not point to the demo domain.
- The social share image is stored at `public/og-image.svg`.

## Portfolio pages (v2)

The home page, résumé and case studies are static HTML in `public/` (`index.html`, `resume.html`, `work/*.html`, `case.css`, `img/`). Astro still builds the 404, cookies, privacy and terms pages, the sitemap and robots.txt. Old routes (`/about`, `/resume`, `/work/*`) redirect to the new pages in `netlify.toml` and `vercel.json`. Archivo is self-hosted from `public/fonts/`.
