# Saloon Ceylonima — Salon Website

A single-page website for **Ceylonima**, a beauty salon in Colombo offering hair, skin, makeup and bridal services. Includes an optional **AI Stylist** powered by Google Gemini. Built by **One Billion Labs**.

- **Firebase Hosting site:** `testsaloonceylonima`
- **Contact shown on the site:** hello@ceylonima.com · +94 11 234 5678 (placeholder details — replace before launch)

---

## Table of contents

1. [Features](#features)
2. [Services listed](#services-listed)
3. [Tech stack](#tech-stack)
4. [Project structure](#project-structure)
5. [Prerequisites](#prerequisites)
6. [Run locally](#run-locally)
7. [Environment variables](#environment-variables)
8. [Turning on the AI Stylist](#turning-on-the-ai-stylist)
9. [Available scripts](#available-scripts)
10. [Build and deploy (Firebase Hosting)](#build-and-deploy-firebase-hosting)
11. [Troubleshooting](#troubleshooting)

---

## Features

| Section | Component | What it does |
|---|---|---|
| Navigation | `components/Navigation.tsx` | Sticky menu with links to each section |
| Hero | `components/Hero.tsx` | Opening banner with call-to-action |
| Services | `components/Services.tsx` | Service cards built from `constants.tsx` |
| Contact | `components/Contact.tsx` | Location, phone and email |
| Footer | `components/Footer.tsx` | Links and copyright |
| AI Stylist *(built, not yet on the page)* | `components/AIStylist.tsx` | Chat for style advice (`gemini-3-flash-preview`) and AI-generated style inspiration images (`gemini-2.5-flash-image`) |

## Services listed

Defined in `constants.tsx`:

- **Hair:** Haircut & Styling, Artisanal Hair Coloring, Keratin / Smoothening, Luxury Hair Treatments
- **Skin:** Deep Cleansing Facial, Glow & Anti-Aging Facial, Acne Defense Treatment
- **Makeup:** Sophisticated Party Makeup, Bridal Artistry, Photoshoot Makeup
- **Packages:** Bridal Grooming Suite, Special Occasion Ritual

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 19 + TypeScript 5.8 |
| AI | Google Gemini via `@google/genai` |
| Styling | Tailwind CSS (CDN) |
| Fonts | Playfair Display, Montserrat |
| Build tool | Vite 6 |
| Hosting | Firebase Hosting |

## Project structure

```
1B---Saloon-ceylonima/
├── index.html                 # HTML shell, Tailwind CDN, fonts
├── index.tsx                  # React entry point
├── App.tsx                    # Navigation, Hero, Services, Contact, Footer
├── constants.tsx              # Service list (name, category, description, price)
├── types.ts                   # Service and ChatMessage types
├── components/
│   ├── Navigation.tsx  Hero.tsx  Services.tsx  Contact.tsx  Footer.tsx
│   └── AIStylist.tsx          # Gemini chat + image ideas
├── services/
│   └── geminiService.ts       # getStyleAdvice(), generateStyleInspiration()
├── Hero.tsx, Navigation.tsx   # Older copies (the app uses the ones in components/)
├── vite.config.js             # Used by Vite: port 5173, reads API_KEY
├── vite.config.ts             # Alternative config: port 3000, reads GEMINI_API_KEY
├── firebase.json  .firebaserc # Firebase Hosting config
└── package.json
```

> Vite picks `vite.config.js` before `vite.config.ts`, so the dev server runs on **port 5173** and reads the key from **`API_KEY`**. Delete one of the two files if you want a single source of truth.

## Prerequisites

| Tool | Version | Check |
|---|---|---|
| [Node.js](https://nodejs.org) | 18 or newer (20 LTS recommended) | `node -v` |
| npm | comes with Node.js | `npm -v` |
| Git | any recent version | `git --version` |
| Google Gemini API key | only for the AI Stylist — [Google AI Studio](https://aistudio.google.com/apikey) | — |
| Firebase CLI | only to deploy | `firebase --version` |

## Run locally

```bash
# 1. Clone the repository
git clone https://github.com/harshalekamge/1B---Saloon-ceylonima.git
cd 1B---Saloon-ceylonima

# 2. Install dependencies
npm install

# 3. (Optional) add the Gemini key — set both names so either config works
printf "API_KEY=your_gemini_api_key\nGEMINI_API_KEY=your_gemini_api_key\n" > .env.local

# 4. Start the development server
npm run dev
```

Open **http://localhost:5173** (the terminal prints the exact URL).

## Environment variables

Create `.env.local` in the project root (ignored by Git):

```env
API_KEY=your_gemini_api_key
GEMINI_API_KEY=your_gemini_api_key
```

| Variable | Read by | Purpose |
|---|---|---|
| `API_KEY` | `vite.config.js` (active) | Gemini key for the AI Stylist |
| `GEMINI_API_KEY` | `vite.config.ts` | Same key, if you switch to the `.ts` config |

The current page doesn't use the AI Stylist, so the site runs fine without any key.

## Turning on the AI Stylist

1. Add your key to `.env.local` as shown above.
2. In `App.tsx`, import and place the component where you want it:

   ```tsx
   import AIStylist from './components/AIStylist';
   // ...
   <Services />
   <AIStylist />
   <Contact />
   ```

3. Restart `npm run dev`.

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the build at http://localhost:4173 |

## Build and deploy (Firebase Hosting)

```bash
npm install -g firebase-tools
firebase login

npm run build
firebase deploy --only hosting
```

`firebase.json` serves `dist/` on the `testsaloonceylonima` site and rewrites all routes to `index.html`.

## Troubleshooting

| Problem | Fix |
|---|---|
| Unstyled page | Tailwind loads from a CDN — check your internet connection |
| AI Stylist returns errors | Check `API_KEY` is in `.env.local`, then restart the dev server |
| Port already in use | `npm run dev -- --port 5174` |
| `firebase deploy` asks which project | `firebase use --add` and pick the Ceylonima project |

---

Website by One Billion Labs · © Saloon Ceylonima
