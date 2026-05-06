# CLAUDE.md — frelo Support Center

## Design Laws (never break these)

### Colors on dark backgrounds (`#1B0D02`)
- **Fraunces big headlines** → cream `#E5D5BF` ✓
- **Everything else** (body, labels, nav, subtitles) → **white `#ffffff`**
- Never use `rgba(255,255,255,0.35)` or other faded values as a default — use `opacity-60/80` only for intentional secondary hierarchy

### "Dark" always means `#1B0D02`
- Never use `#000000` or `bg-black` — frelo's dark is `#1B0D02`

### Font sizes
- **Body / supporting text:** `text-[18px]` minimum — never `text-sm` (14px) or `text-base` (16px)
- **Afacad bold titles** (article titles in lists, card headings): `text-[28px]`
- **Fraunces section titles:** follow BRAND.md scale

### No eyebrows
- Never add `.fp-eyebrow` / small uppercase label above headings

### Buttons
- CTA: always `.fp-cta` class — gold gradient, pill shape, white text
- Never dark text on CTA buttons

### Logo
- Use `background-image` crop technique matching tryfrelo.com exactly
- Never stretch or distort the logo PNG

---

## Stack
Next.js 14 + TypeScript + Tailwind CSS 3

## Routes
- `/` — home (search + categories)
- `/[category]` — article list
- `/[category]/[slug]` — article
- `/contact` — contact form

## Content
All articles live in `src/data/articles.ts` — edit there to add/update content.

## Commands
```bash
npm run dev -- -p 3001   # dev server
npm run build            # production build
npm run typecheck        # TypeScript check
```

## Deploy
Vercel auto-deploy from GitHub. Target domain: `help.tryfrelo.com`
