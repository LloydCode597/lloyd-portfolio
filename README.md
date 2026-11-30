# Lloyd Allen Portfolio

React + Vite portfolio. Light theme is cool blue, dark theme is near-black with amber. Projects are split into Web and Games tabs.

## Run locally
```bash
npm install
npm run dev
```

## Edit content
Everything (bio, links, skills, projects) is in `src/data.js`. To add a project, add an object with `category: "web"` or `"game"`.

## Deploy (GitHub Pages)
1. Push to the `main` branch of the new repo.
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. The included workflow builds and publishes on every push.
