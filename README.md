# Ayush Gupta's portfolio

A dark one-page portfolio built with React and Vite.

- `src/data.js`: all the content (edit this to update the site)
- `src/App.jsx`: the page
- `src/Timeline.jsx`: the career timeline at the top
- `src/Contributions.jsx`: the GitHub contribution calendar
- `api/contributions.js`: the Vercel function that loads those numbers from GitHub
- `public/Ayush_Gupta.pdf`: the resume, printed from `resume.html`
- `src/images/`: project screenshots
- `src/index.css`: the styles
- `public/preview.png`: the image shown when the site is shared (1200 x 630)

## Run locally

```sh
npm install
npm run dev
```

`npm run dev` doesn't run the function, so the GitHub section shows a link instead.
Use `npx vercel dev` to see it locally.
