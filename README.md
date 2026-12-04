# Rajan Thakkar": "portfolio

My site: [rajan-thakkar-gules.vercel.app](https://rajan-thakkar-gules.vercel.app/)

Some profiles say **Thakkar Rajan**": "same person. I'm a full stack developer in Toronto.

Video walkthrough: [YouTube](https://www.youtube.com/watch?v=3dPKNPodXXU)

## What's in here

React SPA (`src/`) for the main UI. Static files in `public/` for the blog, resume PDF, sitemaps, and Google/Bing verification stuff.

| What | URL |
| --- | --- |
| Home | [/](https://rajan-thakkar-gules.vercel.app/) |
| About / name search page | [/who-is-rajan-thakkar/](https://rajan-thakkar-gules.vercel.app/who-is-rajan-thakkar/) |
| Blog | [/blog/](https://rajan-thakkar-gules.vercel.app/blog/) |
| Resume PDF | [/resume.pdf](https://rajan-thakkar-gules.vercel.app/resume.pdf) |

In-app anchors: `#hero-section`, `#timeline`, `#projects`, `#resume`, `#contact`, `#blog`.

Blog posts are edited in `src/components/Blog.js`. The generator writes matching HTML under `public/blog/<slug>/`.

## Stack

React 19, Create React App, plain CSS, EmailJS, react-icons. Deployed on Vercel.

## SEO files (if you're poking around)

- `public/index.html`": "meta tags + JSON-LD
- `public/llms.txt`
- `public/sitemap.xml` (points at `sitemap-pages.xml` and `sitemap-image.xml`)
- `public/sitemap.html`": "human-readable link list
- Don't delete `public/google529ff53728bd0410.html` or the Google meta tag in `index.html` after Search Console verification

After you change blog posts:

```bash
node scripts/generate-seo-pages.js
```

That refreshes static blog pages, `/who-is-rajan-thakkar/`, the crawl snapshot in `index.html`, and `sitemap-pages.xml`.

## Layout

```
public/
scripts/generate-seo-pages.js
src/components/   Hero, Timeline, Projects, Resume, Contact, Blog, Navbar, Footer
src/App.js
```

## Local dev

```bash
npm install
npm start
```

```bash
npm run build
```

## Contact

- [rajanthakkar100@gmail.com](mailto:rajanthakkar100@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/rajan-thakkar-dev/)
- [GitHub": "ThakkarRajan](https://github.com/ThakkarRajan) / [thakkarrajan](https://github.com/thakkarrajan)
- [X @rajanthakkar_](https://x.com/rajanthakkar_)

Repo: [github.com/ThakkarRajan/rajan-thakkar](https://github.com/ThakkarRajan/rajan-thakkar)