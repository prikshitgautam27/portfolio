# Prikshit Gautam's portfolio

A React site with playable demos. Live at https://gautam-prikshit.is-a.dev/

## Run it

```
npm install
npm start        # local site on http://localhost:3000
npm test         # checks the demo logic
npm run build    # production build in /build
```

The "Ask my AI" chat calls `api/chat.js`, a Vercel function. It needs the `pgautam_api` environment variable set in Vercel, and it doesn't run under `npm start`.

## Change the content

- Projects, experience, skills, links and the 30-second brief: `src/data/profile.js`
- What the chat assistant knows: the prompt in `api/chat.js`. Keep it in step with `profile.js`.
- Resume: replace `public/resume.pdf`
- Colours and type: the variables at the top of `src/index.css`

## Keep it fast

- Compress videos before adding them, and give each one a poster image. They load only when someone presses play:
  `ffmpeg -i in.mp4 -an -vf "scale=1120:-2,fps=20" -c:v libx264 -crf 30 -movflags +faststart out.mp4`
- Save images as WebP, about 1,120 pixels wide.
- The hero canvas (`src/components/StitchField.jsx`) draws only while its stitches are moving and on screen.
