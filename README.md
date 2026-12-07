# KAZE Traders — Marketing website

Professional static marketing site for the KAZE business app.

## Pages

| Page | Purpose |
|------|---------|
| `index.html` | Homepage — hero, value, modules, steps, pricing teaser, testimonials, CTA |
| `features.html` | Full feature grid |
| `pricing.html` | Packages |
| `services.html` | Support / onboarding services |
| `apps.html` | How to access the product |
| `screenshots.html` | Product tour panels |
| `about.html` | Company / product story |
| `faq.html` | Accordion FAQ |
| `contact.html` | Contact form + channels |
| `legal.html` | Licence summary |
| `404.html` | Not found |

## Design

- Shared design system in `css/styles.css` (dark, green accent, glass, motion)
- Behaviour in `js/main.js` (mobile nav, reveal, FAQ, contact mailto, WhatsApp float)
- Assets in `assets/`

## Preview

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Configure

1. Replace WhatsApp number in `js/main.js` (`wa.me/260970000000`).
2. Replace `mailto:hello@kazetraders.com` if you use another inbox.
3. Point sitemap/robots domains to your real host.
4. App URL default: `https://kaze-traders-business-app-cn0y.onrender.com`

## Deploy

Static host (Render Static Site, Netlify, Cloudflare Pages, Vercel). No build step. Publish this folder root.
- sitemap.xml / robots.txt included for SEO
