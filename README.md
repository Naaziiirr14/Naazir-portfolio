# Sheikh Naazir U — Portfolio

A dark, developer-themed portfolio built with React, Vite, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

## Deploy to Vercel

1. Push this folder to a new GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Vite (auto-detected). Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

## Edit your projects

Everything you'll want to update lives in `src/data.js`:
- `profile` — your name, title, tagline, social links
- `skills` — the skill tags
- `featured` — the big featured project card (currently Pizza Palace)
- `projects` — the grid of other projects (add/remove objects freely)

No need to touch any other file to update content.
