# Riya Rana, portfolio (Next.js + three.js)

A scroll-driven portfolio. One fixed 3D scene glides between sections as you scroll, the projects
pin and scroll sideways, the skills form a draggable 3D sphere, and the cards tilt toward the pointer.

## Edit your content
Everything lives in `lib/data.ts`:
- `CONFIG.resumeUrl`: paste a public resume PDF link to show the Resume button.
- `CONFIG.cert2025Url`: paste your 2025 Amazon certificate link to show its button.
- `JOBS[0].bullets`: add your P&G project outcomes once you have them.
- Projects, achievements and skills are in the same file.
The P&G status chip switches by date (joining, current, completed), so it never needs editing.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes a static site to ./out
```

## Host free on GitHub Pages
- Repo named `riyarana25.github.io`: run `npm run build`, then publish the contents of `out/`
  (easiest: push `out/` to a `gh-pages` branch or use the GitHub Actions "Next.js" Pages workflow).
- Any other repo name: build with `BASE_PATH=/<repo> npm run build` so the asset paths match.
Then add the link to LinkedIn (Featured) and your GitHub profile README.

Colors are CSS variables at the top of `app/globals.css`. The 3D poses per section are in `components/Scene.tsx` (`POSES`).
