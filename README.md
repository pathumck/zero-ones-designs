# Zero Ones Designs Website

Single-page React + Vite site. Every CTA opens WhatsApp with a pre-filled message. No backend.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

## Deploy (free static hosting)

| Platform | Settings |
| --- | --- |
| Cloudflare Pages | Build command `npm run build`, output directory `dist` |
| Vercel | Framework: Vite (auto-detected) |
| Netlify | Build command `npm run build`, publish directory `dist` |

## Project structure

```
src/
  components/   Navbar, Logo, WhatsAppButton, FloatingWhatsApp, Reveal,
                HeroShowcase, ZeroOneMark, PortfolioModal
  sections/     Hero, Services, Portfolio, Why, Process, Contact, Footer
  data/
    siteConfig.js   brand, WhatsApp number, WhatsApp messages, nav links
    services.js     services, "why" principles, process steps
    portfolio.js    portfolio items + categories
  utils/whatsapp.js builds the wa.me link
  styles/global.css all styling (colour tokens at the top)
public/portfolio/   put your portfolio images here
```

## Change WhatsApp number or messages

Edit `src/data/siteConfig.js`:
- `WHATSAPP.number` (digits only, international format) and `WHATSAPP.display`
- `WHATSAPP_MESSAGES`: the pre-filled text for the general, cv, website and social messages

## Replace portfolio images

1. Copy your image into `public/portfolio/` (e.g. `cv-01.jpg`).
2. In `src/data/portfolio.js`, on the item set:
   ```js
   image: '/portfolio/cv-01.jpg',
   ```
3. Update `title`, `description`, `category` (`cv` | `website` | `social`) and `size` (`tall` | `wide` | `square`).
4. Add or remove items freely. The grid and filters update automatically.

Suggested image shapes: `tall` ≈ 3:4, `wide` ≈ 16:10, `square` = 1:1.

## Add prices later

In `src/data/services.js`, set `startingPrice` (e.g. `'Starting from LKR …'`) on a service. It appears on the card automatically. Leave `null` to hide it.

## Colours and fonts

Colour tokens are CSS variables at the top of `src/styles/global.css` (`--bg`, `--accent`, …). Fonts (Space Grotesk + Manrope) load from Google Fonts in `index.html`.
