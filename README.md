# The Ben — Official Artist Showcase & Direct-to-Fan Platform

Editorial, interactive artist experience built for Rwandan Afro-R&B and Afropop superstar **The Ben** (Benjamin Mugisha · [@theben3](https://www.instagram.com/theben3/)).

## Features

- **WebGL Hero Stage with Live Sunglass Video Reflections:** Custom Three.js GLSL shader compositing animated arena stage reels exclusively inside the lenses of The Ben's sunglasses with Fresnel highlights and cursor parallax.
- **Scroll-Choreographed Editorial Sections:**
  - **Hero (`#hero`):** Warm cream pebbled surface, dual opposite kinetic marquee wordmarks, metallic gold era trading card, and calligraphic signature.
  - **Defining Eras (`#gallery`):** Diagonal polygon wipe reveal into a horizontal scroll timeline spanning *Amahirwe Yambere* (2009), *I'm in Love* (2012), *Habibi* (2016), *Why · East Africa* (2022), and *Plenty Love* + *Inshallah* (2025–26).
  - **Story (`#about`):** Line-by-line quote reveal and polaroid exit transitions.
  - **Ventures (`#services`):** Sticky 6-pillar showcase covering PressOne Entertainment, BK Arena's *New Year Groove*, Mission 2027, UN Headquarters NYC, East Africa Link, and global diaspora touring.
  - **Giving (`#cta`):** Expandable 5-strip interactive accordion featuring *Light My Candle* and *Mission 2027*.
  - **Live Energy (`#testimonial`):** Dynamic cream-to-obsidian scroll transition and border-only polaroid marquee.
  - **Closing Stage & Glass Dock (`#footer`):** Animated stroke signature, frosted glass navigation card, and quick actions.
- **Direct-to-Fan Monetization & Modals:**
  - **Official Storefront & Patronage (`Shop · Vinyl · VIP`):** Limited gold vinyl LP, PressOne varsity apparel, lossless 24-bit WAV studio downloads, *Inner Circle* membership tiers, and personalized wedding/celebration song dedications.
  - **Multi-Currency Bag & Checkout:** Instant switching across **USD (`$`)**, **RWF**, and **EUR (`€`)** with Mobile Money (MTN/Airtel RW), Card, and PayPal checkout summaries.
  - **Discography Vault & Official Video Reels:** Searchable 2007–2026 catalog with producer/director credits and embedded YouTube music video playback.
  - **Tour Dates, VIP Ticketing & Fan Circle:** Regional filters (East Africa / Diaspora), tiered concert tickets (General Arena, Golden Circle, VIP Meet & Greet), presale city alerts, and fan dedication wall.
  - **Booking & Official EPK:** Promoter inquiry brief generator, downloadable `.txt` EPK, press bios, accolades, and life timeline.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Three.js (GLSL custom lens shader)
- Lenis smooth scroll
- Lucide React icons

## Development

```bash
pnpm install
pnpm dev
```

## Production Build

```bash
pnpm run build
pnpm run preview
```
