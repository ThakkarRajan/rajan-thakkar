const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const today = new Date().toISOString().slice(0, 10);
const origin = "https://rajan-thakkar-gules.vercel.app";
const whoIsUrl = `${origin}/who-is-rajan-thakkar/`;
const headshot = `${origin}/images/rajan-thakkar-professional-headshot.jpg`;
const headshot480 = `${origin}/images/rajan-thakkar-professional-headshot-480w.jpg`;

function postSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizeDashes(text) {
  return String(text)
    .replace(/\u2014/g, ", ")
    .replace(/\u2013/g, " - ")
    .replace(/\*\*(.+?)\*\*\s*,\s*/g, "**$1**: ");
}

function inlineFormat(text) {
  return escapeHtml(normalizeDashes(text)).replace(
    /\*\*(.+?)\*\*/g,
    "<strong>$1</strong>",
  );
}

const { parseBlogMarkdown } = require(path.join(
  root,
  "src/utils/parseBlogMarkdown.js",
));

function blocksToHtml(blocks) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "h2":
          return `<h2>${inlineFormat(block.text)}</h2>`;
        case "h3":
          return `<h3 class="article-subheading">${inlineFormat(block.text)}</h3>`;
        case "ul":
          return `<ul>${block.items
            .map((item) => `<li>${inlineFormat(item)}</li>`)
            .join("")}</ul>`;
        case "code":
          return `<pre class="article-code"><code>${escapeHtml(
            block.content,
          )}</code></pre>`;
        case "p":
        default:
          return `<p>${inlineFormat(block.text).replace(/\n/g, "<br />")}</p>`;
      }
    })
    .join("\n");
}

function markdownToHtml(markdown) {
  return blocksToHtml(parseBlogMarkdown(markdown));
}

function isoDate(value) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return today;
  return parsed.toISOString().slice(0, 10);
}

const blogSrc = fs.readFileSync(
  path.join(root, "src/components/Blog.js"),
  "utf8",
);
const start = blogSrc.indexOf("const blogPosts = ");
const end = blogSrc.indexOf("function postSlug");
if (start < 0 || end < 0) {
  throw new Error("Could not find blogPosts in Blog.js");
}
const expr = blogSrc
  .slice(start + "const blogPosts = ".length, end)
  .trim()
  .replace(/;\s*$/, "");
const blogPosts = eval(expr);

const projects = [
  [
    "I Love Resumes",
    "https://iloveresumes.ca",
    "AI resume tailoring, job matching, and PDF/Word export.",
  ],
  [
    "Zapphir",
    "https://zapphir.com",
    "AI-assisted medical care staffing platform, built end to end.",
  ],
  [
    "Harmony Salon",
    "https://harmony-salon.vercel.app/",
    "Bridal makeup and salon site with booking paths.",
  ],
  [
    "SnapCycle",
    "https://www.snapcycle.ca/",
    "Photo an item, get local waste-sorting guidance. iOS and Android.",
  ],
  [
    "Circuit",
    "https://play.google.com/store/apps/details?id=com.snapcycle.circuit",
    "Circuit sorting app for partner municipalities.",
  ],
  [
    "Screen Text",
    "https://github.com/ThakkarRajan/screentext",
    "Menu bar screen OCR → clipboard. On-device Vision. No account.",
  ],
  [
    "Caliber Construction Dashboard",
    `${origin}/#projects`,
    "Construction project dashboard for tasks, progress, and analytics.",
  ],
  [
    "Liftmates Car-pool",
    "https://github.com/ThakkarRajan/liftmates-master",
    "Real-time carpooling app with Firebase.",
  ],
  [
    "Harsmo Ventures Website",
    "https://harsmo-ventures-1syw.vercel.app/",
    "Import-export company site.",
  ],
  [
    "Lavish Look Salon Website",
    "https://salon-website-eta.vercel.app/",
    "Salon site with maps and booking.",
  ],
  [
    "Weather App",
    "https://github.com/ThakkarRajan/Weather-App",
    "Local forecasts via the OpenWeather API.",
  ],
  [
    "NaturalWalk",
    "https://github.com/ThakkarRajan/NaturalWalk-iOS-Application",
    "iOS walking and mindfulness tracker.",
  ],
  [
    "News App",
    "https://github.com/ThakkarRajan/News-Application",
    "Android news reader with a swipeable layout.",
  ],
  [
    "My Alarm",
    "https://github.com/ThakkarRajan/MyAlarmByRajan",
    "Android alarm clock with snooze and dark mode.",
  ],
];

const siteNavHtml = `<nav class="site-nav" aria-label="Site">
      <a href="${origin}/">Home</a>
      <span aria-hidden="true"> · </span>
      <a href="${origin}/blog/">Blog</a>
      <span aria-hidden="true"> · </span>
      <a href="${whoIsUrl}">About</a>
    </nav>`;

const siteFooterHtml = `<footer class="site-footer">
      <p><a href="${origin}/">Portfolio</a> · <a href="${origin}/blog/">Blog</a> · <a href="${whoIsUrl}">About Rajan Thakkar</a> · <a href="${origin}/#contact">Contact</a></p>
      <p>© ${new Date().getFullYear()} Rajan Thakkar · Toronto, Canada</p>
    </footer>`;

const staticPageStyles = `
    body { margin: 0; background: #0f0f1a; color: #f2f2f5; font-family: system-ui, -apple-system, sans-serif; line-height: 1.65; }
    main { max-width: 42rem; margin: 0 auto; padding: 2rem 1.25rem 2.5rem; min-height: 70vh; }
    a { color: #8ecbff; }
    h1 { line-height: 1.25; font-size: 2rem; margin: 0.5rem 0 1rem; }
    h2 { font-size: 1.25rem; margin: 1.75rem 0 0.75rem; line-height: 1.3; }
    article p { margin: 0 0 1rem; line-height: 1.7; }
    article h3.article-subheading { font-size: 1.05rem; color: #8ecbff; margin: 1.25rem 0 0.5rem; font-weight: 600; line-height: 1.35; }
    article ul { padding-left: 1.25rem; margin: 0.35rem 0 1.15rem; }
    article li { margin-bottom: 0.5rem; line-height: 1.6; }
    article pre.article-code { background: rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 1rem 1.1rem; overflow-x: auto; margin: 0.75rem 0 1.15rem; }
    article pre.article-code code { font-size: 0.88rem; line-height: 1.55; white-space: pre-wrap; }
    .meta { color: #b7b7c4; }
    .site-nav { margin-bottom: 1.5rem; font-size: 0.95rem; }
    .site-footer { border-top: 1px solid rgba(255,255,255,0.08); margin-top: 2.5rem; padding-top: 1.25rem; color: #b7b7c4; font-size: 0.9rem; text-align: center; }
    .site-footer p { margin: 0.35rem 0; }
    .article-footer { margin-top: 2rem; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.08); color: #b7b7c4; font-size: 0.95rem; }
    figure { margin: 0 0 1.5rem; }
    figure img { width: min(100%, 280px); height: auto; border-radius: 50%; display: block; margin: 0 auto; }
    figcaption { text-align: center; color: #b7b7c4; margin-top: 0.75rem; font-size: 0.95rem; }
  `;

const pageShell = ({
  title,
  description,
  canonical,
  body,
  jsonLd,
  ogType = "article",
}) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="author" content="Rajan Thakkar" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${origin}/images/rajan-thakkar-og.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${origin}/images/rajan-thakkar-og.jpg" />
  <link rel="icon" href="/favicon.ico" />
  <script type="application/ld+json">${jsonLd}</script>
  <style>${staticPageStyles}</style>
</head>
<body>
  <main>
    ${siteNavHtml}
    ${body}
    ${siteFooterHtml}
  </main>
</body>
</html>
`;

const blogDir = path.join(root, "public/blog");
fs.rmSync(blogDir, { recursive: true, force: true });
fs.mkdirSync(blogDir, { recursive: true });

const entries = blogPosts.map((post) => {
  const slug = postSlug(post.title);
  const url = `${origin}/blog/${slug}/`;
  const published = isoDate(post.date);
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: published,
    author: { "@id": `${origin}/#person` },
    publisher: { "@id": `${origin}/#person` },
    mainEntityOfPage: url,
    url,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    inLanguage: "en-US",
  });
  const html = pageShell({
    title: `${post.title} | Rajan Thakkar`,
    description: post.excerpt,
    canonical: url,
    jsonLd,
    body: `<article>
      <p class="meta">${escapeHtml(post.category)} · <time datetime="${published}">${escapeHtml(post.date)}</time> · ${escapeHtml(post.readTime)}</p>
      <h1>${escapeHtml(post.title)}</h1>
      ${markdownToHtml(post.content)}
      <div class="article-footer">
        <p><a href="${origin}/blog/">← All blog posts</a> · <a href="${origin}/">Portfolio home</a> · <a href="${origin}/#contact">Contact</a></p>
      </div>
    </article>`,
  });
  const dir = path.join(blogDir, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  return { ...post, slug, url, published };
});

const indexJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Rajan Thakkar Developer Blog",
  url: `${origin}/blog/`,
  author: { "@id": `${origin}/#person` },
  blogPost: entries.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: post.url,
    datePublished: post.published,
  })),
});

const indexHtml = pageShell({
  ogType: "website",
  title: "Developer blog | Rajan Thakkar",
  description:
    "Articles by Rajan Thakkar, full stack developer in Toronto, on hiring, React, and building software.",
  canonical: `${origin}/blog/`,
  jsonLd: indexJsonLd,
  body: `<h1>Developer blog</h1>
    <p>Articles by <a href="${whoIsUrl}">Rajan Thakkar</a> (Thakkar Rajan), full stack developer in Toronto. You can also browse posts in the <a href="${origin}/#blog">on-site blog section</a>.</p>
    <ul>
      ${entries
        .map(
          (post) =>
            `<li><a href="${post.url}">${escapeHtml(post.title)}</a>: ${escapeHtml(post.excerpt)}</li>`,
        )
        .join("\n")}
    </ul>`,
});
fs.writeFileSync(path.join(blogDir, "index.html"), indexHtml);

const snapshot = `<div id="crawl-snapshot" class="seo-crawl-snapshot" aria-hidden="true">
      <figure>
        <img src="${headshot480}" alt="Rajan Thakkar (Thakkar Rajan), full stack developer, Toronto, Canada" width="240" height="240" />
        <figcaption>Rajan Thakkar · Thakkar Rajan · full stack developer, Toronto, Canada</figcaption>
      </figure>
      <h1>Rajan Thakkar</h1>
      <p><strong>Thakkar Rajan</strong> · <strong>Rajan</strong>: same person. Full stack developer in Toronto, Ontario, Canada. React, Node.js, and TypeScript. Official site: <a href="${origin}/">${origin.replace("https://", "")}</a>. <a href="${whoIsUrl}">Who is Rajan Thakkar?</a></p>
      <h2>Who is Rajan Thakkar?</h2>
      <p>Rajan Thakkar is a full stack developer in Toronto, Canada. Portfolio, photo, resume, projects, and contact at <a href="${origin}/">${origin}</a>.</p>
      <h2>Who is Thakkar Rajan?</h2>
      <p>Thakkar Rajan is Rajan Thakkar, the name order used on some LinkedIn and GitHub profiles. One developer; same photo and site.</p>
      <h2>Who is Rajan?</h2>
      <p>Here, Rajan means Rajan Thakkar, Toronto full stack developer. See <a href="${whoIsUrl}">who is Rajan Thakkar</a> for the official profile and headshot.</p>
      <p>Full stack developer in Toronto, Ontario, Canada. React, Node.js, and TypeScript. Also listed as Thakkar Rajan on some profiles.</p>
      <p>Full stack developer in Toronto. Web and mobile apps with React, Node.js, TypeScript, and Swift.</p>
      <h2>Experience</h2>
      <ul>
        <li>SnapCycle - Full Stack Developer (Jun 2025 - Present)</li>
        <li>Freelance - Full Stack Developer (Jan 2025 - Present)</li>
        <li>Vosyn - Frontend Developer Intern (Aug 2024 - Jan 2025)</li>
        <li>Inferenz - Machine Learning Intern (Sep 2021 - Jan 2022)</li>
      </ul>
      <h2>Projects</h2>
      <ul>
        ${projects
          .map(
            ([title, href, blurb]) =>
              `<li><a href="${href}">${escapeHtml(title)}</a>: ${escapeHtml(blurb)}</li>`,
          )
          .join("\n        ")}
      </ul>
      <h2>Developer blog</h2>
      <ul>
        ${entries
          .map(
            (post) =>
              `<li><a href="${post.url}">${escapeHtml(post.title)}</a>: ${escapeHtml(post.excerpt)}</li>`,
          )
          .join("\n        ")}
      </ul>
      <p><a href="${origin}/blog/">All articles</a> · <a href="${origin}/resume.pdf">Resume (PDF)</a> · <a href="${origin}/#contact">Contact</a></p>
      <p>Email <a href="mailto:rajanthakkar100@gmail.com">rajanthakkar100@gmail.com</a> · +1-437-755-3112</p>
    </div>`;

const indexPath = path.join(root, "public/index.html");
const indexHtmlSource = fs.readFileSync(indexPath, "utf8");
const snapshotPattern =
  /<!-- seo:snapshot:start -->[\s\S]*<!-- seo:snapshot:end -->/;
if (!snapshotPattern.test(indexHtmlSource))
  throw new Error("snapshot markers missing");
const nextIndex = indexHtmlSource.replace(
  snapshotPattern,
  `<!-- seo:snapshot:start -->\n      ${snapshot}\n      <!-- seo:snapshot:end -->`,
);
fs.writeFileSync(indexPath, nextIndex);

const faqJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is Rajan Thakkar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Rajan Thakkar is a full stack developer in Toronto, Ontario, Canada. Official photo and portfolio: ${origin}/ and ${origin}/who-is-rajan-thakkar/.`,
      },
    },
    {
      "@type": "Question",
      name: "Who is Thakkar Rajan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Thakkar Rajan is the same person as Rajan Thakkar, a Toronto full stack developer. Official site: ${origin}/.`,
      },
    },
    {
      "@type": "Question",
      name: "Who is Rajan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `On ${origin}, Rajan refers to Rajan Thakkar (Thakkar Rajan), full stack developer in Toronto. Profile: ${origin}/who-is-rajan-thakkar/.`,
      },
    },
  ],
});

const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${origin}/#person`,
  name: "Rajan Thakkar",
  alternateName: ["Thakkar Rajan", "Rajan V. Thakkar", "Rajan"],
  url: origin,
  image: {
    "@type": "ImageObject",
    url: headshot,
    contentUrl: headshot,
    width: 819,
    height: 819,
    caption: "Rajan Thakkar (Thakkar Rajan), full stack developer, Toronto",
  },
  jobTitle: "Full Stack Developer",
  worksFor: { "@type": "Organization", name: "SnapCycle" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Toronto",
    addressRegion: "Ontario",
    addressCountry: "CA",
  },
  sameAs: [
    "https://www.linkedin.com/in/rajan-thakkar-dev/",
    "https://github.com/thakkarrajan",
    "https://github.com/ThakkarRajan",
    "https://x.com/rajanthakkar_",
  ],
});

const whoIsDir = path.join(root, "public/who-is-rajan-thakkar");
fs.mkdirSync(whoIsDir, { recursive: true });
const whoIsHtml = pageShell({
  ogType: "profile",
  title: "Who is Rajan Thakkar? | Thakkar Rajan | Photo & Profile",
  description:
    "Who is Rajan Thakkar? Rajan Thakkar (Thakkar Rajan) is a full stack developer in Toronto, Canada, photo, bio, and official portfolio.",
  canonical: whoIsUrl,
  jsonLd: `[${personJsonLd},${faqJsonLd}]`,
  body: `<figure>
      <img src="${headshot}" alt="Photo of Rajan Thakkar, also known as Thakkar Rajan · full stack developer, Toronto, Canada" width="819" height="819" />
      <figcaption>Rajan Thakkar · Thakkar Rajan · Toronto, Canada</figcaption>
    </figure>
    <h1>Rajan Thakkar</h1>
    <p>Also known as <strong>Thakkar Rajan</strong> and <strong>Rajan</strong> on social profiles. Full stack developer in Toronto, Ontario, Canada.</p>
    <p><a href="${origin}/">Official portfolio</a> · <a href="${origin}/#contact">Contact</a> · <a href="${origin}/resume.pdf">Resume (PDF)</a></p>
    <h2>Who is Rajan Thakkar?</h2>
    <p>Rajan Thakkar builds web and mobile products with React, Node.js, TypeScript, and modern cloud tooling. He works as a full stack developer in Toronto and publishes projects, a developer blog, and an open resume on <a href="${origin}/">${origin.replace("https://", "")}</a>.</p>
    <h2>Who is Thakkar Rajan?</h2>
    <p><strong>Thakkar Rajan</strong> is the same individual as Rajan Thakkar, family-name-first ordering on LinkedIn and GitHub. One person, one official site, one professional headshot.</p>
    <h2>Who is Rajan?</h2>
    <p>If you searched for <strong>Rajan</strong> and mean the Toronto developer behind this site, that is <strong>Rajan Thakkar</strong> (Thakkar Rajan). For other people named Rajan, check context; this page is the authoritative profile for this developer.</p>
    <h2>Profiles</h2>
    <ul>
      <li><a href="https://www.linkedin.com/in/rajan-thakkar-dev/">LinkedIn: Rajan Thakkar</a></li>
      <li><a href="https://github.com/thakkarrajan">GitHub: thakkarrajan</a></li>
      <li><a href="https://github.com/ThakkarRajan">GitHub: ThakkarRajan</a></li>
      <li><a href="https://x.com/rajanthakkar_">X: @rajanthakkar_</a></li>
    </ul>`,
});
fs.writeFileSync(path.join(whoIsDir, "index.html"), whoIsHtml);

const urls = [
  { loc: `${origin}/`, priority: "1.0" },
  { loc: whoIsUrl, priority: "0.95" },
  { loc: `${origin}/blog/`, priority: "0.8" },
  ...entries.map((post) => ({ loc: post.url, priority: "0.7" })),
  { loc: `${origin}/resume.pdf`, priority: "0.4" },
  { loc: `${origin}/sitemap.html`, priority: "0.3" },
];

const sectionLinks = [
  ["Home", `${origin}/`],
  ["Who is Rajan Thakkar?", whoIsUrl],
  ["Experience", `${origin}/#timeline`],
  ["Projects", `${origin}/#projects`],
  ["Resume", `${origin}/#resume`],
  ["Contact", `${origin}/#contact`],
  ["Blog (on-site)", `${origin}/#blog`],
  ["Blog (articles)", `${origin}/blog/`],
  ["Resume PDF", `${origin}/resume.pdf`],
  ["XML sitemap", `${origin}/sitemap.xml`],
];

const urlset = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (item) => `  <url>
    <loc>${item.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${item.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(root, "public/sitemap-pages.xml"), urlset);

const sitemapHtml = pageShell({
  ogType: "website",
  title: "Sitemap | Rajan Thakkar",
  description:
    "All pages on rajan-thakkar-gules.vercel.app: portfolio sections, blog articles, and resume.",
  canonical: `${origin}/sitemap.html`,
  jsonLd: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Sitemap",
    url: `${origin}/sitemap.html`,
    isPartOf: { "@id": `${origin}/#website` },
  }),
  body: `<h1>Sitemap</h1>
    <p>Pages on <a href="${origin}/">rajan-thakkar-gules.vercel.app</a>.</p>
    <h2>Site sections</h2>
    <ul>
      ${sectionLinks.map(([label, href]) => `<li><a href="${href}">${escapeHtml(label)}</a></li>`).join("\n")}
    </ul>
    <h2>Blog articles</h2>
    <ul>
      ${entries
        .map(
          (post) =>
            `<li><a href="${post.url}">${escapeHtml(post.title)}</a></li>`,
        )
        .join("\n")}
    </ul>
    <p>Machine-readable: <a href="${origin}/sitemap.xml">sitemap.xml</a> (index), <a href="${origin}/sitemap-pages.xml">sitemap-pages.xml</a>, <a href="${origin}/sitemap-image.xml">sitemap-image.xml</a>.</p>`,
});
fs.writeFileSync(path.join(root, "public/sitemap.html"), sitemapHtml);

for (const file of ["sitemap.xml", "sitemap-image.xml"]) {
  const full = path.join(root, "public", file);
  const xml = fs
    .readFileSync(full, "utf8")
    .replace(/<lastmod>[\d-]+<\/lastmod>/g, `<lastmod>${today}</lastmod>`);
  fs.writeFileSync(full, xml);
}

console.log(`Wrote ${entries.length} articles + blog index`);
entries.forEach((post) => console.log(post.slug));
