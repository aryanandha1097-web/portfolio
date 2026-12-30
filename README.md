# Aryanandha Satheesh — Personal Portfolio

Static personal developer portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, configured for automated **GitHub Pages** hosting.

- **Live Site (after pushing & enabling Pages):** https://aryanandha1097-web.github.io/portfolio/
- **Source Folder:** [`personal-portfolio/`](./personal-portfolio/)
- **Deployment Workflow:** [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml)

## One-Time GitHub Pages Setup

1. Push the latest changes to the `main` branch:
   ```bash
   git add .
   git commit -m "Configure GitHub Pages hosting"
   git push origin main
   ```
2. On GitHub, open **Repository → Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab to watch **Deploy to GitHub Pages** complete (about 30–60 seconds). Your site will then be live at `https://aryanandha1097-web.github.io/portfolio/`.

Every future push to `main` automatically updates the live site.
