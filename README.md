# WellZED Website (React + Vite + React Router)

Multi-page marketing site for WellZED, an Australian NDIS software company.
Brand details, copy and product info live in `src/data/site.js`.
Logo assets (`logo-mark.png`, `logo-lockup.png`) live in `public/`.

## Quick start

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
```

Requires Node 18+.

## Pages

| Route | Page | Contents |
|---|---|---|
| `/` | Home | Hero + validation console, stats, product overview, teasers for every other page |
| `/products` | Products | Full detail per product: audience, feature lists, "Open the app" links, in-page index |
| `/why-us` | Why Us | Stats, story, four promises, values |
| `/custom-software` | Custom Software | 6 service areas, 3 engagement models, tech stack, process |
| `/updates` | Updates | All news with category filter (Product update / Pricing / Guide / Company) |
| `/contact` | Contact | Form (opens pre-filled email), direct details, demo tips, FAQs |

## Where to customise

| What | Where |
|---|---|
| Company name, ABN, email, phone, address | `src/data/site.js` → `BRAND` |
| Product details, features, app links | `src/data/site.js` → `PRODUCT_GROUPS` (set each `url` to the live app) |
| Story, values, services, models, FAQs, news | `src/data/site.js` |
| Hero console line items | `src/data/site.js` → `CONSOLE_ROWS` |
| Colours, fonts, radii | `src/styles/global.css` → `:root` variables |
| Section markup | `src/components/*.jsx` and `src/pages/*.jsx` |

Almost all copy lives in `src/data/site.js`, so non-developers can edit
content without touching components.

## Contact form

By default the form opens the visitor's mail client pre-filled (no backend
needed). To submit to an API instead, replace `handleSubmit` in
`src/pages/ContactPage.jsx` with a `fetch()` to your endpoint or a service
like Formspree.

## Deploying (important for SPAs)

React Router uses browser history, so your host must serve `index.html`
for unknown paths:

- **Netlify**: add `_redirects` file with `/* /index.html 200`
- **Vercel**: works out of the box for Vite SPAs
- **nginx**: `try_files $uri /index.html;`
- **Apache**: rewrite all routes to `/index.html`

## Structure

```
index.html                    fonts + meta
src/
  main.jsx                    entry (BrowserRouter)
  App.jsx                     routes + persistent Header/Footer
  data/site.js                ALL content & brand config
  hooks/useReveal.js          scroll-reveal, re-runs per route
  styles/global.css           design tokens + all styling
  pages/
    Home.jsx                  section composition for /
    ProductsPage.jsx          /products
    WhyUsPage.jsx             /why-us
    CustomSoftwarePage.jsx    /custom-software
    UpdatesPage.jsx           /updates (with filter state)
    ContactPage.jsx           /contact (with form state)
  components/
    Header.jsx                sticky glass nav, active link state, mobile menu
    Footer.jsx                acknowledgement, product links, NDIA disclaimer
    ScrollToTop.jsx           scrolls to top (or #hash) on navigation
    PageHero.jsx              shared interior page header
    Hero.jsx / ValidationConsole.jsx / StatsBand.jsx / Products.jsx /
    WhyUs.jsx / CustomDev.jsx / Process.jsx / News.jsx / CTA.jsx / Icon.jsx
```

## Notes

- Accessibility: focus-visible outlines, labelled form fields, aria on the
  updates filter and mobile menu, `prefers-reduced-motion` respected.
- The footer keeps an NDIA non-affiliation disclaimer — recommended, as the
  NDIA restricts implied affiliation.
