# Abdullah Essa — Engineering Portfolio

**Staff Software Engineer | Android Platform & Developer Experience**

[Visit my portfolio](https://abdallaadelessa.github.io/) · [LinkedIn](https://www.linkedin.com/in/abdallaadelessa/) · [GitHub](https://github.com/abdallaadelessa)

I’m a Staff Software Engineer with over 13 years of experience in Android development. I work on Core Android in Yelp’s Developer Experience department, where I build shared libraries, developer tools and testing infrastructure. I use AI to automate repetitive work and speed up engineering projects.

You’ll find projects covering:

- Android architecture and developer experience
- AI skills, agent-ready developer tools and AI-assisted release scheduling
- Automated UI testing and test infrastructure
- JVM bytecode instrumentation and performance engineering
- Release automation and application reliability
- Product development, including [Azan Munich](https://github.com/abdallaadelessa/azan-munich), a Kotlin Multiplatform app for Android and iOS

## About this website

The site is built with plain HTML, CSS and JavaScript, with no build step, and hosted on GitHub Pages. You can open it in a browser directly.

- `index.html` is the main portfolio page (English), with structured profile metadata.
- `case-studies/` holds the in-depth case studies (`yelp-android-cli.html`, `flatwhite.html`, `okresponse.html`, `compose-tracing.html`) of selected projects.
- `cv/index.html` is the printable CV (2 pages, A4), and `cv/Abdullah_Essa.pdf` is the PDF made from it.
- `impressum.html` is the legal notice and privacy information (Impressum & Datenschutz).
- `404.html` is the "page not found" page.
- `assets/css/styles.css` holds all styles, including light and dark themes.
- `assets/js/main.js` handles the theme toggle, the email link, scroll effects and the category navigation.
- `assets/img/` holds the favicon, the social preview image, the Azan Munich screenshots and the Backstack Viewer screenshot.
- `robots.txt` and `sitemap.xml` help search engines index the site.
- `.nojekyll` tells GitHub Pages to serve the static files directly.

## Local development

Open `index.html` directly in a browser, or serve the repository locally using Python:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) to preview the site.

## Deployment

GitHub Pages serves the root of the `main` branch. Changes committed and pushed to `main` trigger an automatic deployment. The deployment status is available in the repository's [Actions](https://github.com/abdallaadelessa/abdallaadelessa.github.io/actions) tab.
