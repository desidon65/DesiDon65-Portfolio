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

`vite.config.ts` configures `base: '/DesiDon65-Portfolio/'` for production builds (and `VITE_BASE_PATH` from `actions/configure-pages@v5`), React Router uses `import.meta.env.BASE_URL` as its `basename`, and `dist/404.html` is generated automatically as an SPA fallback.

1. **Push all updated files** to the `main` branch of `https://github.com/desidon65/DesiDon65-Portfolio`:
   ```bash
   git add .
   git commit -m "Configure GitHub Pages production build for DesiDon65-Portfolio"
   git push origin main
   ```
2. **Important — Set GitHub Pages Source to GitHub Actions**:
   - Open `https://github.com/desidon65/DesiDon65-Portfolio/settings/pages`.
   - Under **Build and deployment → Source**, select **GitHub Actions** (do *not* use **Deploy from a branch**, which serves the unbuilt source `index.html` and causes a blank white screen).
3. **Verify the Workflow & Live URL**:
   - Open the **Actions** tab and wait for **Deploy Portfolio to GitHub Pages** to turn green.
   - Your portfolio will be live at `https://desidon65.github.io/DesiDon65-Portfolio/`.

*(Optional)* Update your public contact email in `src/data/portfolioData.ts` (`contact.email`) before pushing if you want visitors to email you directly.
