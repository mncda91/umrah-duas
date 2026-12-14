# Umrah Duas · উমরাহর দোয়া

A pocket Umrah dua book as an offline web app (PWA).

- Arabic, English transliteration, Bangla pronunciation (উচ্চারণ), English and Bangla meaning
- Step-by-step rites (Hanafi): Ihram, Tawaf, Sa'i, Halq/Taqsir, plus travel duas and Madinah ziyarah
- Tawaf and Sa'i tap counters (vibrate, keep the screen on, remember the count)
- Language toggles, text size, night mode
- Hotel & Haram map: pin Makkah/Madinah hotels and meeting points, walking route and time, Google Maps walking directions
- Personal dua list and details, stored only on the phone
- Works fully offline after the first visit

## Install on a phone
- **Android (Chrome):** ⋮ → Install app
- **iPhone (Safari):** Share → Add to Home Screen

## Files
| Path | What it is |
|---|---|
| `index.html` | The whole app: content, layout and logic |
| `sw.js` | Service worker that caches everything for offline use |
| `manifest.json` | App name, colours and icons for installing |
| `fonts/` | Amiri (Arabic), Noto Serif (English), Noto Sans Bengali |
| `icons/` | Home-screen icons |
| `lib/` | Leaflet 1.9.4 (map library) |
| `vercel.json` | Stops Vercel caching `sw.js`, so updates reach phones |

## Updating
Edit and push to `main`. Vercel redeploys automatically. When you change any file, also change the `CACHE` name at the top of `sw.js` so phones fetch the new version.

Map tiles: © OpenStreetMap contributors. Walking routes: FOSSGIS routing (routing.openstreetmap.de).

No build step: Vercel framework preset is "Other".
