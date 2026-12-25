# Ayush Gupta's portfolio

A dark one-page portfolio built with React and Vite.

- `src/data.js`: all the content (edit this to update the site)
- `src/App.jsx`: the page
- `src/Timeline.jsx`: the career timeline at the top
- `src/lens.js`: the circle of colour around the mouse
- `src/Projects.jsx`: the projects, which change as you scroll
- `src/Activity.jsx`: the GitHub and LeetCode calendars
- `api/`: the Vercel functions that load those numbers
- `public/Ayush_Gupta.pdf`: the resume, printed from `resume.html`
- `src/images/`: project screenshots
- `src/index.css`: the styles
- `public/preview.png`: the image shown when the site is shared (1200 x 630)

## Run locally

```sh
npm install
npm run dev
```

`npm run dev` doesn't run the functions, so those sections show links instead.
Use `npx vercel dev` to see them locally.
