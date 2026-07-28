# Najiya K K — Portfolio

A React + Vite + Tailwind portfolio site, styled around a database-schema
theme (a nod to the "backend and database systems" focus on the resume).

## Run locally

```
npm install
npm run dev
```

Open the printed localhost URL.

## Customize

- All content (name, projects, skills, certifications, contact links) lives
  in `src/App.jsx` near the top, in the `SKILLS`, `PROJECTS`, and
  `CERTIFICATIONS` arrays — edit those directly, no need to touch the layout.
- Project descriptions are drafted from the resume; rewrite them in your own
  words once you're happy with the details, and replace the placeholder
  `link: "https://github.com/Najiyakk"` on each project with the actual repo
  link once each one is pushed to GitHub.
- Colors and fonts are defined in `tailwind.config.js` under `theme.extend`.

## Deploy to Vercel (free)

1. Create a new GitHub repo (e.g. `portfolio`) and push this project:
   ```
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Najiyakk/portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com and sign in with your GitHub account.
3. Click **Add New → Project**, select your `portfolio` repo.
4. Vercel auto-detects Vite — leave the defaults (Build Command:
   `npm run build`, Output Directory: `dist`) and click **Deploy**.
5. You'll get a live URL like `portfolio-najiya.vercel.app` in under a
   minute. Every time you push to `main`, it redeploys automatically.

To use a custom domain later, add it under Project → Settings → Domains.
