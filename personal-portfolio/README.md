# Personal Portfolio Website — B.Tech Information Technology

A modern, fully responsive static developer portfolio website built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript**. It requires no backend, build step, or package manager—simply open `index.html` in any browser or deploy straight to GitHub Pages or Netlify.

## Features

- **Dark & Light Mode** with blue-to-purple gradient accents, glassmorphism cards, CSS custom properties, and `localStorage` persistence.
- **Fixed Glassmorphic Navigation Bar** with scroll progress indicator, active section scroll-spy, and responsive mobile hamburger menu.
- **Hero Section** featuring a glowing animated portrait frame, typing role animation, quick highlight stats, Download Resume CTA, Contact Me button, and social links.
- **About Me Section** with professional introduction, career objective, personal information table, career goals, and interests/hobbies.
- **Education Timeline** displaying B.Tech IT, Higher Secondary (Class XII), and Secondary School (Class X) milestones in a vertical timeline.
- **Interactive Skills Section** with category filter tabs (`All`, `Programming`, `Web & Database`, `Core & Tools`) and scroll-animated progress bars covering:
  - C Programming, Python, Java, HTML, CSS, JavaScript, SQL, DBMS, Data Structures, Git and GitHub.
- **Projects Showcase** with responsive cards for *Online Student Management System*, *Campus Nexus*, and *Smart Waste Segregation Machine*, complete with an interactive project detail modal and GitHub links.
- **Certificates Gallery** with click-to-preview full-resolution lightbox modal and keyboard arrow (`←` / `→` / `Esc`) navigation.
- **Static Contact Section** featuring a validated `mailto:` contact form, live character counter, one-click email copy button, and toast notifications.
- **Accessible & Fast**: Skip link, semantic HTML5 landmarks, ARIA attributes, `prefers-reduced-motion` support, inline SVG icons (zero icon-CDN dependency), lazy-loaded images, and SEO meta tags.

## Folder Structure

```text
personal-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── project-sms.png
│   │   ├── project-campus-nexus.png
│   │   └── project-waste-segregation.png
│   ├── certificates/
│   │   ├── cert-python.png
│   │   ├── cert-webdev.png
│   │   ├── cert-dsa.png
│   │   └── cert-sql.png
│   └── resume.pdf
└── README.md
```

## How to Customize

1. **Personal Details & Links** — Search for `Aryanandha Satheesh`, `aryanandha.satheesh.it@example.com`, `aryanandhasatheesh-it`, and `Aurora Institute of Technology` in `index.html` and `js/script.js` to replace them with your own details.
2. **Typing Phrases & Modal Data** — Edit `PORTFOLIO_EMAIL`, `TYPING_ROLES`, `PROJECTS_DATA`, and `CERTIFICATES_DATA` at the top of `js/script.js`.
3. **Theme Colors** — Adjust the CSS variables inside `:root` and `[data-theme="light"]` in `css/style.css`.
4. **Media & Resume** — Replace the placeholder images in `assets/images/`, `assets/certificates/`, and `assets/resume.pdf` with your own files using the same filenames (or update the paths).

## Running Locally

Double-click `personal-portfolio/index.html` or open it in any modern browser. Everything works directly via `file://` without a local server.

## Deployment

### GitHub Pages
1. Push the contents of `personal-portfolio/` to the root of a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.

### Netlify
1. Log in to Netlify and click **Add new site → Deploy manually**.
2. Drag and drop the `personal-portfolio/` folder onto the upload zone.
3. Your live site URL will be generated automatically.

## License

Free to customize and use for academic submissions, personal portfolios, internships, and job applications.
