# Badminton Flaps

This repository now includes a deployable web remake of Flappy Bird called **Badminton Flaps**.

## What changed

- The main playable experience is now a browser game.
- The bird has been replaced with a **shuttlecock**.
- The pillars have been replaced with **badminton rackets**.
- Input works with **tap**, **click**, and **Space bar**.
- The original packaged Unity Windows build is still kept in the repository for reference.

## Project files

- `index.html` - game page
- `styles.css` - game layout and visual styling
- `game.js` - gameplay logic and canvas rendering
- `Flappy Bird.exe` and Unity folders - original desktop build

## Run locally

You can open `index.html` in a browser, or serve the folder with any static server.

## Deploy

This version is now easy to deploy as a static site:

1. Vercel
   - Default domain: `your-project.vercel.app`
   - Good custom domains: `badmintonflaps.com`, `play.badmintonflaps.com`, `game.badmintonflaps.com`
2. Netlify
   - Default domain: `your-project.netlify.app`
   - Good custom domains: `play.yourdomain.com`, `flaps.yourdomain.com`
3. GitHub Pages
   - Default domain: `https://<username>.github.io/<repo>/`
   - Good custom domain: `play.yourdomain.com`
4. Cloudflare Pages
   - Default domain: `your-project.pages.dev`
   - Good custom domains: `play.yourdomain.com`, `badminton.yourdomain.com`

## GitHub push flow

```powershell
git add .
git commit -m "Create Badminton Flaps web remake"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Limitation

The original Unity source project is not present here, so this remake was built as a web game rather than editing the compiled Unity binary directly.
