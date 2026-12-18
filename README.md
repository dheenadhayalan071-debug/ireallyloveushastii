# SHASTI.EXE — The Recovery Protocol

A mobile-first, playful surprise website for Shasti, built with React + Vite and ready for Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Add Batman's voice message

1. Record a 30–45 second voice note.
2. Export it as an MP3 named `voice-message.mp3`.
3. Put the file inside the `public/` folder:
   `public/voice-message.mp3`
4. The final reveal already contains an audio player that loads this exact path.

The website includes a friendly fallback note until the audio file is added.

## Add the next-meeting countdown

The current build displays “NEXT MEETING: CLASSIFIED” because the date is not known yet.
If you want a live countdown, provide a date and time and I can add it. Do not guess the date.

## Deploy to Vercel

1. Create a GitHub repository and upload the project files.
2. Go to https://vercel.com/new and import that repository.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click Deploy.

No database, login, API key or environment variables are required.

## Personalisation checklist

- [ ] Add `public/voice-message.mp3`.
- [ ] Preview on a phone.
- [ ] Deploy to Vercel.
- [ ] Send Shasti the link with a short message.

## Notes

- The “treatment” activity is fictional humour, not medical advice.
- The site does not collect or transmit user data.
- “I'm tired, let me rest” opens the final reveal immediately.
- The final reveal is also accessible from mission control at any time.
