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

## Qur'ān data credits
- Arabic (Uthmani), English (Saheeh International), Bangla meaning (Muhiuddin Khan), transliteration (Tanzil.net): via [quran-json](https://github.com/risan/quran-json), CC BY 4.0.
- Bangla pronunciation (quran/btr.json): from the [al_quran](https://github.com/Khalidhassan3011/al_quran) package, MIT License, Copyright (c) 2022 Khalid Hassan. 26:1 and 26:227 were missing and were written for this app. The whole dataset was then checked letter by letter against the Arabic and 558 āyāt were corrected (missing or extra words, ব written for و, broken characters, translations left in place of pronunciation, wrong vowels).
