# Portfolio

Personal developer portfolio built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Make it yours

All content lives in **`src/data/portfolio.ts`**: name, bio, skills, projects and experience.

- **Projects**: add an object to `projects`. Each one gets its own page at `/projects/<slug>`.
- **Screenshots**: put images in `public/projects/` and set `image: "/projects/my-shot.png"`.
- **Résumé**: put your CV at `public/resume.pdf`.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No configuration is needed.
