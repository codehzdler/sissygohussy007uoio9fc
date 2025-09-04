# Resona (Web) — React + Vite + Tailwind

A lightweight Spotify-style web client prototype that streams via the YouTube IFrame Player API and uses the YouTube Data API v3 for search. Also supports metadata lookup via Last.fm and optional JioSaavn queries via a user-configurable CORS proxy.

## Features
- Sidebar, top search bar, home, search, library, settings, bottom player.
- Playback queue with play/pause/next/prev/seek/shuffle/repeat.
- Queue persisted to localStorage.
- Hard expiry: app redirects to https://hzndler.github.io/resona/ after 24/10/2025.
- Disclaimer shown in Settings.
- Emits Discord-rich-presence-like events via `window.dispatchEvent('resona:drp')` and updates `document.title` while playing.

## Env / Setup

Create a `.env` file in project root with:

```
VITE_YT_API_KEY=your_youtube_data_api_key
VITE_LASTFM_API_KEY=your_lastfm_api_key
VITE_SAAVN_PROXY=https://your-cors-proxy.example.com
```

Install & run:

```bash
npm install
npm run dev
```

## Notes & Compliance

- This client uses the YouTube IFrame Player API for playback (compliant with YouTube ToS) and the YouTube Data API v3 for searching. Use your own API key.
- If you plan to use JioSaavn, supply a proxy URL in `VITE_SAAVN_PROXY` and ensure you comply with any third-party terms.

## Build

`npm run build` to produce a production build.

## Limitations

This is a prototype skeleton focused on frontend app structure and integration points — you'll likely want to expand the player integration (hook into YT events), add routing, authentication, and better UX.

