# Kalendar by Kasign

A minimalist, offline-first calendar with Gregorian (AD) and Nepali Bikram Sambat (BS) dates, 10 original visual plates, events, and whole-month print / PNG export.

**Website and downloads:** https://kartproduction.github.io/kalendarbykasign/
**Android APK:** see the [latest release](https://github.com/kartproduction/kalendar/releases/latest)

> **View-only source.** This repository is public so you can see how the app was made and learn from it. The code is **not** free to copy, host, or reuse. See [License](#license).

---

## Features

- AD + BS dates side by side (or AD only, or BS only), in English and नेपाली
- 10 Kasign visual plates: plain, scenic photo, photo with quote, Nepali (AD + BS), and two notes layouts
- Month view and year grid, week starting Sunday or Monday
- Festivals and public holidays (Nepal 2083 BS and U.S. federal holidays) plus your own events
- Tithi and Panchang: tithi on every day, Ekadashi (with its name), Purnima, Aunsi, Pradosh, Sankashti Chaturthi and Masik Shivaratri, nakshatra, lunar month, and a month table. Calculated for Kathmandu at sunrise (approximate)
- Offline: the app bundles its own styles (`www/css/tailwind.css`) and fonts. After you change classes in `www/index.html`, run `bash scripts/build-css.sh` (the APK workflow does it for you).
- Reminders (Android app): a notification the evening before Ekadashi, Purnima and Aunsi, at a time you choose.
- Home-screen widget shows today's tithi. A place setting (Kathmandu by default, plus other Nepal, India and world cities or your own coordinates) controls sunrise and tithi times.
- Print and PDF add a second page with the month's tithi list. Export .ICS can add Ekadashi, Purnima and Aunsi as all-day events.
- Tools: AD ↔ BS converter, days-between calculator, event and festival search
- Export: whole-month print / save as PDF, PNG of the active plate (9:16 or 16:9), calendar file (.ics), JSON backup and restore
- Light and dark mode
- Works offline after the first load (on the web), and as an Android app

## One file, two places

The whole app is a single `index.html`. It checks where it is running:

| Where | What you see |
|---|---|
| Website | Everything: Mobile Demo, Windows Demo, Downloads & Plates, Calendar, Tools, Credits |
| Android app, Windows launcher, installed web app | Only the calendar, Tools, Designs and Credits. Demos and download cards are hidden. The Credits tab has an "Updates" link to the website. |

The same `index.html` is kept in two repositories:

| Repository | Purpose |
|---|---|
| `kalendarbykasign` | The website (GitHub Pages) |
| `kalendar` (this one) | The Android app source, the APK build, and the releases |

When the app changes, upload the same `index.html` to **both** repositories.

## Project structure

```
kalendar/
├── www/                  # the app: index.html (and assets)
├── scripts/              # build helper scripts
├── .github/workflows/    # GitHub Actions (APK build)
├── capacitor.config.json
├── package.json
├── LICENSE
└── README.md
```

## Data

- `BSD` holds the BS month lengths for 1978–2088 BS. 2083 BS matches published calendars. 1978–2082 BS come from public converter tables and are checked for consistency (every Nepali New Year falls on 13, 14 or 15 April). 2084 BS onward is projected until the official calendar is published.
- `FEST` is the festival list, stored as `[start, end, name]` in AD dates. 2083 BS festival dates come from the Government of Nepal holiday notice as reproduced by public sources, plus nepcalendar.com for Tihar. Tithi, Purnima and Aunsi are calculated and approximate.
- The app also reads `data/calendar-data.json` from the website when online, so dates can be corrected without a new APK.
- `DESIGNS` / `KASIGN_PLATES` hold the plate names, colors, fonts and quotes.

Found a wrong date? [Report it](https://github.com/kartproduction/kalendar/issues/new?title=Wrong+date+report).

## Build notes (for the maintainer)

### Update the app

1. Replace `www/index.html` with the new `index.html`.
2. Open **Actions → Build APK → Run workflow**.
3. After a few minutes the APK appears under [Releases](https://github.com/kartproduction/kalendar/releases). The website's "Download Android APK" button links to `releases/latest`, so it always opens the newest release.
4. Upload the same `index.html` to the `kalendarbykasign` repository so the website matches.

This is a debug-signed build for testing. Each run may use a new debug key, so a newer build may not install over an older one (uninstall first). For updates that install over the top, use the signed release below.

### Local setup

```
npm install @capacitor/core @capacitor/android @capacitor/filesystem @capacitor/share
npm install -D @capacitor/cli
npx cap add android
npm run sync
```

Then open `android/` in Android Studio, or run `npm run apk:debug`. The APK is created in `android/app/build/outputs/apk/debug/`. Test on a real phone.

### Signed release APK

1. Create a keystore once and back it up somewhere safe outside GitHub: `keytool -genkey -v -keystore release.jks -alias kalendar -keyalg RSA -keysize 2048 -validity 10000`
2. In GitHub **Settings → Secrets and variables → Actions**, add `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_PASSWORD`, and `KEY_ALIAS`.
3. Tag and push: `git tag v1.0.0 && git push origin v1.0.0`. The signed APK is attached to the release.

Never commit the keystore or passwords. Use the same key for every update.

### Notes

- The page loads Tailwind CSS and Google Fonts from the internet. With no connection the app may look unstyled; test it once with airplane mode on.
- Print may not work inside the Android app. Use PNG export or print from a browser.
- If a build fails, check the current Capacitor Android docs, because Capacitor, Gradle and Java requirements change over time.

## Contributing

Bug reports and suggestions are welcome through [Issues](https://github.com/kartproduction/kalendar/issues). Pull requests are accepted for review, but the owner decides what gets merged. By submitting a contribution, you agree it may be used in this project under the same license.

## License

Copyright (c) 2026 kartproduction. All rights reserved.

The source code is visible for **viewing and learning only**. You may not copy, host, redistribute, modify for your own use, or build derivative products from it without written permission. See [LICENSE](LICENSE) for the full terms.

Third-party components (such as Capacitor, Tailwind CSS and any fonts) keep their own licenses. Photos, fonts and quotes used in the designs have their own rights and are not covered by any permission to reuse this code.

## Contact

GitHub: [@kartproduction](https://github.com/kartproduction)
