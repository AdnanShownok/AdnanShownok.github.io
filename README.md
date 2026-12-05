# Adnan Alahi Shownok – Portfolio

Personal portfolio built with React + Vite.

## Run it locally

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Edit the content

All text lives in **`src/data.js`** — profile, about, work, projects, skills and education.
Change it there; the page updates automatically while `npm run dev` is running.

- Photo: replace `src/assets/photo.jpg` (square image works best).
- CV button: put your PDF in `public/` and set `cv` in `src/data.js` to its file name.
- Check the `linkedin` URL in `src/data.js` matches your real profile.



## Build

```bash
npm run build
```

The finished site is in `dist/`.

## Deploy free on GitHub Pages

1. Create a repository named `adnanshownok.github.io` on GitHub and push this project to it.
2. Run `npm run build`.
3. Easiest option: install the helper once with `npm install -D gh-pages`, add
   `"deploy": "gh-pages -d dist"` to the `scripts` in `package.json`, then run `npm run deploy`.
4. On GitHub: Settings → Pages → Source: branch `gh-pages`.

Your site will be live at https://adnanshownok.github.io.

Netlify or Vercel also work: import the repo, build command `npm run build`, output folder `dist`.
