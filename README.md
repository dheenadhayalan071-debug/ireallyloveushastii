# SHASTI.EXE — The Recovery Protocol

A mobile-first, playful surprise website for Shasti, built with React + Vite and ready for Vercel.

## Project structure

```text
index.html            Vite HTML entry
src/main.jsx          React entry point and bundled font imports
src/App.jsx           Missions, progress, and game state
src/FinalReveal.jsx   Accessible final reveal and voice-message fallback
src/styles.css        Global styles
src/App.test.jsx      Interaction and regression tests
public/               Optional static assets, including the voice note
```

## Run locally

Use Node.js 22.13 or newer (the repository includes a `.nvmrc`).

```bash
npm ci
npm run dev
```

Useful checks:

```bash
npm test
npm run lint
npm run format:check
npm run build
npm run preview
```

GitHub Actions runs the formatting, lint, test, and production-build checks on
pull requests and pushes.

## Add Batman's voice message

1. Record a 30–45 second voice note.
2. Export it as an MP3 named `voice-message.mp3`.
3. Put the file inside the `public/` folder:
   `public/voice-message.mp3`.
4. Redeploy or restart the site. The reveal checks for the file and shows the
   audio player only when it is available; otherwise it shows a clear fallback.

No placeholder audio is shipped, so a missing note never becomes a broken player.

## Add the next-meeting countdown

The current build displays “NEXT MEETING: CLASSIFIED” because the date is not
known yet. If you want a live countdown, provide a date and time and I can add
it. Do not guess the date.

## Deploy to Vercel

1. Create a GitHub repository and upload the project files.
2. Go to https://vercel.com/new and import that repository.
3. Framework preset: Vite.
4. Install command: `npm ci`.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Click Deploy.

No database, login, API key, environment variable, or external font service is
required. Progress is stored only in the browser's local storage; the app has no
backend and does not transmit mission answers or progress.

## Personalisation checklist

- [ ] Add `public/voice-message.mp3` if you want the voice note.
- [ ] Preview on a phone and check the keyboard-accessible final reveal.
- [ ] Run `npm test`, `npm run lint`, and `npm run build`.
- [ ] Deploy to Vercel.
- [ ] Send Shasti the link with a short message.

## Notes

- The “treatment” activity is fictional humour, not medical advice.
- Fonts are bundled with the app rather than loaded from Google Fonts.
- The dashboard highlights the next incomplete mission, and completing a mission
  shows a dismissible “up next” notification.
- View, card, result, and modal motion respects reduced-motion preferences.
- “I'm tired, let me rest” opens the final reveal immediately.
- The final reveal is also accessible from mission control at any time.
