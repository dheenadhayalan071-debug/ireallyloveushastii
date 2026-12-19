# SHASTI.EXE — The Recovery Protocol

A mobile-first, playful surprise website for Shasti, built with React + Vite and ready for Vercel.

## Project structure

```text
index.html                    Vite HTML entry
src/main.jsx                  React entry point and bundled font imports
src/App.jsx                   Missions, progress, and game state
src/FinalReveal.jsx           Accessible final reveal and bat-signal surprise
src/MeetingCountdown.jsx      Live meeting countdown
src/styles.css                Global styles
src/App.test.jsx              Interaction and regression tests
src/MeetingCountdown.test.jsx Countdown tests
public/                       Optional static assets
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

## Bat-signal surprise

The final reveal includes an interactive bat-signal. Select **Turn on the
bat-signal** to unlock a personal secret message and a small animation. It needs
no audio file, external service, or additional setup.

## Meeting countdown

The next meeting is set for **Monday, 21 December 2026 at 9:15 AM IST
(UTC+05:30)**. The final reveal shows the date and a live countdown. The ISO
timestamp is defined in `src/MeetingCountdown.jsx`; update that value if the
meeting timezone or time changes.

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

- [ ] Preview the bat-signal surprise and meeting countdown on a phone.
- [ ] Check the keyboard-accessible final reveal.
- [ ] Run `npm test`, `npm run lint`, and `npm run build`.
- [ ] Deploy to Vercel.
- [ ] Send Shasti the link with a short message.

## Notes

- The “treatment” activity is fictional humour, not medical advice.
- Fonts are bundled with the app rather than loaded from Google Fonts.
- The dashboard highlights the next incomplete mission, and completing a mission
  shows a dismissible “up next” notification.
- View, card, result, modal, countdown, and bat-signal motion respects
  reduced-motion preferences.
- “I'm tired, let me rest” opens the final reveal immediately.
- The final reveal is also accessible from mission control at any time.
