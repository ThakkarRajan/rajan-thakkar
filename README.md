# Rajan Thakkar — Developer Portfolio

Official site for **Rajan Thakkar** (also **Thakkar Rajan** on some profiles): full stack developer in Toronto. React single-page app plus static HTML for SEO (blog posts, profile page, sitemaps). Hosted on [Vercel](https://rajan-thakkar-gules.vercel.app/).

**Live:** [rajan-thakkar-gules.vercel.app](https://rajan-thakkar-gules.vercel.app/)

Walkthrough: [YouTube](https://www.youtube.com/watch?v=3dPKNPodXXU)

## Stack

- React 19 · Create React App (`react-scripts`)
- Vanilla CSS · EmailJS · react-icons
- Vercel

## Pages & sections

| Page / section | URL |
| --- | --- |
| Home (hero, projects, resume, contact) | [/](https://rajan-thakkar-gules.vercel.app/) |
| Who is Rajan Thakkar? (photo + FAQ) | [/who-is-rajan-thakkar/](https://rajan-thakkar-gules.vercel.app/who-is-rajan-thakkar/) |
| Blog index | [/blog/](https://rajan-thakkar-gules.vercel.app/blog/) |
| Sitemap (HTML) | [/sitemap.html](https://rajan-thakkar-gules.vercel.app/sitemap.html) |
| Hero | [/#hero-section](https://rajan-thakkar-gules.vercel.app/#hero-section) |
| Timeline | [/#timeline](https://rajan-thakkar-gules.vercel.app/#timeline) |
| Projects | [/#projects](https://rajan-thakkar-gules.vercel.app/#projects) |
| Resume | [/#resume](https://rajan-thakkar-gules.vercel.app/resume.pdf) |
| Contact | [/#contact](https://rajan-thakkar-gules.vercel.app/#contact) |

In-app blog UI lives at `/#blog`. Each article is also a static page under `public/blog/<slug>/index.html` for search engines.

## SEO & discovery

- **Structured data** on the homepage: `Person`, `ProfilePage`, `WebSite`, `FAQPage` (who-is questions), plus section-specific types in `public/index.html`.
- **`public/llms.txt`** — machine-oriented site map for assistants and crawlers.
- **Google Search Console** — HTML file + meta tag verification in `public/` and `index.html` (leave in place after verification).
- **Bing Webmaster** — meta verification in `index.html`.

### Sitemaps

| File | URL |
| --- | --- |
| Index | [sitemap.xml](https://rajan-thakkar-gules.vercel.app/sitemap.xml) |
| Pages | [sitemap-pages.xml](https://rajan-thakkar-gules.vercel.app/sitemap-pages.xml) |
| Images | [sitemap-image.xml](https://rajan-thakkar-gules.vercel.app/sitemap-image.xml) |

Regenerate static blog HTML, who-is page, crawl snapshot, and `sitemap-pages.xml` after editing posts in `src/components/Blog.js`:

```bash
node scripts/generate-seo-pages.js
```

Submit [sitemap.xml](https://rajan-thakkar-gules.vercel.app/sitemap.xml) in Google Search Console.

## Project layout

```
public/                 images, resume PDF, verification files, sitemaps, static blog & who-is HTML
scripts/
  generate-seo-pages.js blog + SEO artifact generator
src/
  components/           Hero, Timeline, Projects, Resume, Contact, Blog, Navbar, Footer
  App.js
  index.js
  styles.css
```

## Run locally

```bash
npm install
npm start
```

Production build:

```bash
npm run build
```

## Contact

- Email: [rajanthakkar100@gmail.com](mailto:rajanthakkar100@gmail.com)
- LinkedIn: [rajan-thakkar-dev](https://www.linkedin.com/in/rajan-thakkar-dev/)
- GitHub: [ThakkarRajan](https://github.com/ThakkarRajan) · [thakkarrajan](https://github.com/thakkarrajan)
- X: [@rajanthakkar_](https://x.com/rajanthakkar_)

**Repo:** [github.com/ThakkarRajan/rajan-thakkar](https://github.com/ThakkarRajan/rajan-thakkar)