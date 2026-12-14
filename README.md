# DesiDon — Developer Portfolio

Official developer portfolio for **DesiDon**, **Senior Developer at Web_Sellers**, specializing in website development, software engineering, and Discord bot development.

- **GitHub**: [https://github.com/desidon65](https://github.com/desidon65)
- **Discord**: `desidon65` ([https://discord.com/users/1520986952608907436](https://discord.com/users/1520986952608907436))

Built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**, pre-configured for free HTTPS hosting on **GitHub Pages**.

---

## Included Features

- **Verified Identity & Experience**: Highlights DesiDon as Senior Developer at Web_Sellers with Website Development as the primary expertise.
- **Discord Contact Card**: Displays `DesiDon65`, functional **ADD ME ON DISCORD** link (`https://discord.com/users/1520986952608907436`), **COPY DISCORD USERNAME**, and **VIEW GITHUB** (`https://github.com/desidon65`).
- **GitHub Integration**: Links directly to `https://github.com/desidon65` and automatically displays public repositories from GitHub alongside editable project tracks.
- **Editable Skill & Project Cards**: Customize skills, project links, or email in the browser (`localStorage`) or update `src/data/portfolioData.ts`.
- **SEO & Social Cards**: OpenGraph, Twitter cards, and Schema.org JSON-LD metadata in `index.html`.

---

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

---

## Publish to GitHub Pages (Free HTTPS Hosting)

`vite.config.ts` automatically configures asset paths for both root domains (`https://desidon65.github.io/`) and repository subdirectories (`https://desidon65.github.io/<repository-name>/`):

- In **GitHub Actions**, `actions/configure-pages@v5` passes `VITE_BASE_PATH` (such as `/<repository-name>/` or `/`) to Vite, React Router uses `import.meta.env.BASE_URL` as its `basename`, and `dist/404.html` is generated automatically as an SPA fallback.
- For **local builds** (`npm run build`), `base` defaults to `'./'` so bundled assets resolve cleanly with relative paths.

1. **Create a GitHub repository** under `https://github.com/desidon65` (for example `portfolio` or `desidon65.github.io`).
2. **Push this source code** to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Publish DesiDon developer portfolio"
   git branch -M main
   git remote add origin https://github.com/desidon65/<repository-name>.git
   git push -u origin main
   ```
3. **Enable GitHub Pages with GitHub Actions**:
   - Open your repository on GitHub and go to **Settings → Pages**.
   - Under **Build and deployment → Source**, choose **GitHub Actions**.
4. **Automatic Deployment**:
   - `.github/workflows/deploy.yml` runs `npm ci` and `npm run build`, uploads `./dist`, and deploys automatically on every push to `main`.
   - Your live HTTPS portfolio will be published at `https://desidon65.github.io/<repository-name>/` (or `https://desidon65.github.io/` if named `desidon65.github.io`).

*(Optional)* Update your public contact email in `src/data/portfolioData.ts` (`contact.email`) before pushing if you want visitors to email you directly.
