import React, { useMemo, useState } from "react";
import { FaFilePdf, FaFileWord } from "react-icons/fa";
import {
  FiCommand,
  FiExternalLink,
  FiGlobe,
  FiGrid,
  FiMonitor,
  FiSmartphone,
  FiSun,
  FiType,
} from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import {
  MdAdminPanelSettings,
  MdAnalytics,
  MdBolt,
  MdContentCopy,
  MdDarkMode,
  MdDashboard,
  MdDevices,
  MdEventAvailable,
  MdGpsFixed,
  MdLocalHospital,
  MdRecycling,
  MdSearch,
  MdSwipe,
} from "react-icons/md";
import {
  SiAndroid,
  SiApple,
  SiAppstore,
  SiFirebase,
  SiGithub,
  SiGooglemaps,
  SiGoogleplay,
  SiMaterialdesign,
  SiNodedotjs,
  SiReact,
  SiSwift,
  SiVercel,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import "../styles.css";
import RevealOnScroll from "./RevealOnScroll";
import Starfield from "./Starfield";

const STORE_LINK_ICONS = {
  "google-play": SiGoogleplay,
  "app-store": SiAppstore,
};

const TAG_ICONS = {
  React: SiReact,
  "Node.js": SiNodedotjs,
  AI: HiSparkles,
  Admin: MdAdminPanelSettings,
  Healthcare: MdLocalHospital,
  Responsive: MdDevices,
  SEO: MdSearch,
  "Booking UX": MdEventAvailable,
  iOS: SiApple,
  Android: SiAndroid,
  SnapCycle: MdRecycling,
  Dashboard: MdDashboard,
  Analytics: MdAnalytics,
  Firebase: SiFirebase,
  "Real-time": MdBolt,
  Vercel: SiVercel,
  Maps: SiGooglemaps,
  "OpenWeather API": FiSun,
  Swift: SiSwift,
  macOS: SiApple,
  OCR: FiType,
  "On-device": MdContentCopy,
  "Menu bar": FiCommand,
  GPS: MdGpsFixed,
  "REST APIs": TbApi,
  "Swipe UI": MdSwipe,
  Material: SiMaterialdesign,
  "Dark mode": MdDarkMode,
};

const TYPE_ICONS = {
  "Web App": FiMonitor,
  "Mobile App": FiSmartphone,
  "Mac App": SiApple,
  "Business Website": FiGlobe,
  Website: FiGlobe,
};

const FILTER = {
  ALL: "all",
  WEB_APP: "web-app",
  MOBILE: "mobile",
  MAC: "mac",
  WEBSITE: "website",
};

const FILTER_LABELS = [
  { id: FILTER.ALL, label: "All" },
  { id: FILTER.WEB_APP, label: "Web apps" },
  { id: FILTER.MOBILE, label: "Mobile" },
  { id: FILTER.MAC, label: "Mac" },
  { id: FILTER.WEBSITE, label: "Websites" },
];

const FILTER_ICONS = {
  [FILTER.ALL]: FiGrid,
  [FILTER.WEB_APP]: FiMonitor,
  [FILTER.MAC]: SiApple,
  [FILTER.MOBILE]: FiSmartphone,
  [FILTER.WEBSITE]: FiGlobe,
};

const ILOVE_RESUMES_IMAGE = "/images/projects/ilove-resumes.png";
const HARMONY_SALON_IMAGE = "/images/projects/harmony-salon.png";
const CIRCUIT_APP_IMAGE = "/images/projects/circuit.png";

const projects = [
  {
    id: "ilove-resumes",
    title: "I Love Resumes",
    filterKey: FILTER.WEB_APP,
    type: "Web App",
    tags: ["React", "Node.js", "AI", "PDF / Word"],
    description:
      "An AI-powered resume tailoring tool with smart job matching, live editing, and PDF/Word export.",
    liveUrl: "https://iloveresumes.ca",
    repoUrl: null,
    image: ILOVE_RESUMES_IMAGE,
    thumbObjectFit: "contain",
    priority: 1,
    caseStudy: {
      problem:
        "Job seekers needed to adapt resumes quickly per role without juggling multiple files or losing version control.",
      solution:
        "Built a full-stack app with guided editing, AI-assisted tailoring, and reliable export to common hiring formats.",
      role: "End-to-end product development: architecture, UI, APIs, and deployment.",
      outcome:
        "A polished, production-ready tool teams and individuals can use to ship tailored applications faster.",
    },
  },
  {
    id: "zapphir",
    title: "Zapphir",
    filterKey: FILTER.WEB_APP,
    type: "Web App",
    tags: ["React", "Node.js", "AI", "Admin", "Healthcare"],
    description:
      "Platform for a medical staffing agency: public site, facility tools, and admin backend.",
    liveUrl: "https://zapphir.com",
    repoUrl: null,
    image: "/images/projects/zapphir.svg",
    thumbObjectFit: "contain",
    priority: 2,
    caseStudy: {
      problem:
        "Healthcare staffing needed one system for coverage requests, placements, and ops instead of spreadsheets and scattered tools.",
      solution:
        "Shipped a full-stack product from scratch: marketing site, authenticated admin and facility experiences, and APIs supporting AI-assisted workflows for medical staffing.",
      role: "Full-stack ownership: architecture, backend, admin UI, public site, and deployment.",
      outcome:
        "A production-ready agency stack on zapphir.com with clear separation between public, facility, and admin surfaces and room to scale staffing operations.",
    },
  },
  {
    id: "harmony-salon",
    title: "Harmony Salon",
    filterKey: FILTER.WEBSITE,
    type: "Business Website",
    tags: ["React", "Responsive", "SEO", "Booking UX"],
    description:
      "Marketing site for an Ahmedabad bridal makeup and salon brand, services, portfolio, pricing, reviews, blog, and trial / WhatsApp booking paths.",
    liveUrl: "https://harmony-salon.vercel.app/",
    repoUrl: null,
    image: HARMONY_SALON_IMAGE,
    thumbObjectFit: "contain",
    priority: 3,
    caseStudy: {
      problem:
        "The salon needed a premium, trustworthy web presence that converts brides researching packages and price lists into booked trials and WhatsApp inquiries.",
      solution:
        "Built a fast, mobile-first experience with clear service sections, social proof, structured pricing cues, and prominent CTAs aligned with how clients actually book.",
      role: "End-to-end site build, layout, content structure, performance, and deployment to production.",
      outcome:
        "A polished presence at harmony-salon.vercel.app that showcases signature services and makes it easy to start a conversation or book a trial.",
    },
  },
  {
    id: "snapcycle",
    title: "SnapCycle",
    filterKey: FILTER.MOBILE,
    type: "Mobile App",
    tags: ["iOS", "Android", "AI", "SnapCycle"],
    description:
      "Photo an item, get municipality-specific sorting (recycle, compost, ecocentre). Maps, reminders, and impact tracking.",
    liveUrl: "https://www.snapcycle.ca/",
    repoUrl: null,
    image: CIRCUIT_APP_IMAGE,
    thumbObjectFit: "contain",
    priority: 4,
    storeLinks: [
      {
        href: "https://play.google.com/store/apps/details?id=com.mobile.snapcycle",
        label: "Google Play",
        icon: "google-play",
      },
      {
        href: "https://apps.apple.com/ca/app/snapcycle/id1661385907",
        label: "App Store",
        icon: "app-store",
      },
    ],
    caseStudy: {
      problem:
        "Waste rules change by municipality. PDFs and guesswork at the bin hurt diversion.",
      solution:
        "Shipped the SnapCycle consumer apps with photo-based guidance, local rules, maps, and reminders.",
      role: "Full stack mobile at SnapCycle: delivery, integrations, work with design and backend.",
      outcome:
        "Live on snapcycle.ca, Google Play, and the App Store for partner municipalities.",
    },
  },
  {
    id: "circuit",
    title: "Circuit",
    filterKey: FILTER.MOBILE,
    type: "Mobile App",
    tags: ["iOS", "Android", "AI", "SnapCycle"],
    description:
      "SnapCycle's Circuit app: one photo, sorting guidance for your municipality. Maps and reminders included.",
    liveUrl: "https://www.snapcycle.ca/",
    repoUrl: null,
    image: CIRCUIT_APP_IMAGE,
    thumbObjectFit: "contain",
    priority: 4,
    storeLinks: [
      {
        href: "https://play.google.com/store/apps/details?id=com.snapcycle.circuit",
        label: "Google Play (Circuit)",
        icon: "google-play",
      },
      {
        href: "https://apps.apple.com/ca/app/circuit-sort-it-in-one-photo/id6756132167",
        label: "App Store (Circuit)",
        icon: "app-store",
      },
    ],
    caseStudy: {
      problem: "Same sorting confusion, packaged for Circuit-branded rollouts.",
      solution:
        "Cross-platform Circuit build with photo guidance, local rules, and partner program hooks.",
      role: "Full stack mobile at SnapCycle with design and backend.",
      outcome:
        "Circuit listed on Google Play and the App Store for partnered municipalities.",
    },
  },
  {
    id: "screentext",
    title: "Screen Text",
    filterKey: FILTER.MAC,
    type: "Mac App",
    tags: ["Swift", "macOS", "OCR", "Menu bar"],
    description:
      "Copy text from anything on screen. Menu bar OCR → clipboard. On-device Vision. No account.",
    liveUrl: "https://github.com/ThakkarRajan/screentext",
    repoUrl: "https://github.com/ThakkarRajan/screentext",
    image: "/images/projects/screentext.png",
    thumbObjectFit: "contain",
    priority: 5,
    caseStudy: {
      problem:
        "Text locked in images, videos, and other apps is awkward to retype, and cloud OCR tools send that screen content off the machine.",
      solution:
        "Shipped Screen Text, a menu bar app with region capture, on-device Vision OCR, global shortcut (⌘⇧2), local history, and a DMG for install without Xcode.",
      role: "Product and native macOS development: SwiftUI, AppKit, capture, OCR, branding, and release packaging.",
      outcome:
        "Open source at github.com/ThakkarRajan/screentext. Recognition stays on the Mac; paste with ⌘V. macOS 14+ (Sonoma).",
    },
  },
  {
    id: "caliber-dashboard",
    title: "Caliber Construction Dashboard",
    filterKey: FILTER.WEB_APP,
    type: "Web App",
    tags: ["React", "Node.js", "Dashboard", "Analytics"],
    description:
      "A project dashboard for construction teams to track tasks, progress, and operational analytics.",
    liveUrl: null,
    repoUrl: null,
    image: "/images/projects/caliber-dashboard.svg",
    priority: 6,
    internalNote:
      "Internal client tool. Live demo and technical walkthrough available on request.",
    contactCta: true,
    caseStudy: {
      problem:
        "Field and office teams needed one place to see project status, workloads, and key metrics without scattered spreadsheets.",
      solution:
        "Delivered a React and Node dashboard focused on clarity, role-relevant views, and maintainable data flows.",
      role: "Full-stack development and UX for operational workflows.",
      outcome:
        "Reduced context-switching for stakeholders; details shared under NDA on request.",
    },
  },
  {
    id: "liftmates",
    title: "Liftmates Car-pool",
    filterKey: FILTER.MOBILE,
    type: "Mobile App",
    tags: ["Android", "Firebase", "Real-time"],
    description:
      "A real-time carpooling app to simplify commutes with Firebase-backed tracking and authentication.",
    liveUrl: null,
    repoUrl: "https://github.com/ThakkarRajan/liftmates-master",
    image: "/images/projects/liftmates.svg",
    priority: 7,
  },
  {
    id: "harsmo",
    title: "Harsmo Ventures Website",
    filterKey: FILTER.WEBSITE,
    type: "Business Website",
    tags: ["React", "Responsive", "Vercel"],
    description:
      "A responsive React site for an international import-export company: services, profile, and contact with a modern UI.",
    liveUrl: "https://harsmo-ventures-1syw.vercel.app/",
    repoUrl: null,
    image: "/images/projects/harsmo.svg",
    priority: 8,
    caseStudy: {
      problem:
        "The business needed a credible web presence that works globally and reflects a professional logistics brand.",
      solution:
        "Structured content for services and company story, fast loads, and clear paths to contact.",
      role: "Design and full front-end build; deployment to production hosting.",
      outcome:
        "A maintainable marketing site the client can extend as offerings grow.",
    },
  },
  {
    id: "lavish-salon",
    title: "Lavish Look Salon Website",
    filterKey: FILTER.WEBSITE,
    type: "Website",
    tags: ["React", "Maps", "Booking UX"],
    description:
      "A stylish site for a local salon featuring services, Google Maps integration, and online booking flows.",
    liveUrl: "https://salon-website-eta.vercel.app/",
    repoUrl: null,
    image: "/images/projects/lavish-salon.svg",
    priority: 9,
  },
  {
    id: "weather",
    title: "Weather App",
    filterKey: FILTER.MOBILE,
    type: "Mobile App",
    tags: ["Android", "OpenWeather API"],
    description:
      "A minimal weather app with accurate local forecasts via the OpenWeather API.",
    liveUrl: null,
    repoUrl: "https://github.com/ThakkarRajan/Weather-App",
    image: "/images/projects/weather.svg",
    priority: 10,
  },
  {
    id: "naturalwalk",
    title: "NaturalWalk",
    filterKey: FILTER.MOBILE,
    type: "Mobile App",
    tags: ["iOS", "Swift", "GPS"],
    description:
      "A mindfulness and walking tracker with a clean UI and GPS integration.",
    liveUrl: null,
    repoUrl: "https://github.com/ThakkarRajan/NaturalWalk-iOS-Application",
    image: "/images/projects/naturalwalk.svg",
    priority: 11,
  },
  {
    id: "news-app",
    title: "News App",
    filterKey: FILTER.MOBILE,
    type: "Mobile App",
    tags: ["Android", "REST APIs", "Swipe UI"],
    description:
      "Stay updated with dynamic news feeds and a swipeable, readable article experience.",
    liveUrl: null,
    repoUrl: "https://github.com/ThakkarRajan/News-Application",
    image: "/images/projects/news.svg",
    priority: 12,
  },
  {
    id: "my-alarm",
    title: "My Alarm",
    filterKey: FILTER.MOBILE,
    type: "Mobile App",
    tags: ["Android", "Material", "Dark mode"],
    description:
      "Alarm clock with snooze, sound options, and a polished dark mode interface.",
    liveUrl: null,
    repoUrl: "https://github.com/ThakkarRajan/MyAlarmByRajan",
    image: "/images/projects/my-alarm.svg",
    priority: 13,
  },
];

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState(FILTER.ALL);

  const sorted = useMemo(
    () => [...projects].sort((a, b) => (a.priority || 99) - (b.priority || 99)),
    [],
  );

  const visible = useMemo(() => {
    if (activeFilter === FILTER.ALL) return sorted;
    return sorted.filter((p) => p.filterKey === activeFilter);
  }, [sorted, activeFilter]);

  return (
    <>
      <Starfield />

      <section
        id="projects"
        className="projects-section"
        aria-labelledby="projects-heading"
      >
        <header className="projects-section-header">
          <h2 id="projects-heading" className="section-title">
            My Projects
          </h2>
          <p className="projects-intro">
            Web apps, client sites, mobile, and Mac tools. React, Node.js,
            Swift. Filter by type or open demos and repos where listed.
          </p>
        </header>

        <div
          className="projects-filter"
          role="toolbar"
          aria-label="Filter projects by category"
        >
          {FILTER_LABELS.map(({ id, label }) => {
            const FilterIcon = FILTER_ICONS[id];
            return (
              <button
                key={id}
                type="button"
                className={`project-filter-btn${activeFilter === id ? " is-active" : ""}`}
                onClick={() => setActiveFilter(id)}
                aria-pressed={activeFilter === id}
              >
                {FilterIcon ? (
                  <FilterIcon className="project-filter-icon" aria-hidden />
                ) : null}
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <RevealOnScroll>
          <div className="projects-grid">
            {visible.map((project) => {
              const schemaUrl =
                project.storeLinks?.[0]?.href ||
                project.liveUrl ||
                project.repoUrl ||
                undefined;

              const TypeIcon = TYPE_ICONS[project.type];

              return (
                <article
                  className="project-card"
                  key={project.id}
                  itemScope
                  itemType="https://schema.org/SoftwareApplication"
                >
                  <div className="project-card-thumb">
                    <img
                      src={project.image}
                      alt={`Preview graphic for ${project.title}`}
                      width={800}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      className={`project-card-thumb-img${
                        project.thumbObjectFit === "contain"
                          ? " project-card-thumb-img--contain"
                          : ""
                      }`}
                    />
                  </div>
                  <div className="project-card-body">
                    <div className="project-card-meta">
                      <span className="project-type-badge">
                        {TypeIcon ? (
                          <TypeIcon className="project-type-icon" aria-hidden />
                        ) : null}
                        {project.type}
                      </span>
                    </div>
                    <h3 itemProp="name">{project.title}</h3>
                    <p className="project-card-desc" itemProp="description">
                      {project.description}
                    </p>
                    <ul className="project-tags" aria-label="Technologies">
                      {project.tags.map((tag) => {
                        const TagIcon = TAG_ICONS[tag];
                        return (
                          <li key={tag}>
                            <span className="project-tag">
                              {tag === "PDF / Word" ? (
                                <span
                                  className="project-tag-icon-pair"
                                  aria-hidden
                                >
                                  <FaFilePdf />
                                  <FaFileWord />
                                </span>
                              ) : TagIcon ? (
                                <TagIcon
                                  className="project-tag-icon"
                                  aria-hidden
                                />
                              ) : null}
                              {tag}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                    {project.internalNote && (
                      <p className="project-internal-note">
                        {project.internalNote}
                      </p>
                    )}
                    <div className="project-cta-row">
                      {project.liveUrl && project.storeLinks?.length ? (
                        <a
                          className="btn btn-project-secondary project-cta-link"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open website: ${project.title}`}
                        >
                          <FiGlobe
                            className="project-cta-icon"
                            aria-hidden
                          />
                          <span>
                            {project.id === "snapcycle"
                              ? "snapcycle.ca"
                              : "Website"}
                          </span>
                        </a>
                      ) : null}
                      {project.storeLinks?.length ? (
                        <div className="project-store-row">
                          {project.storeLinks.map((link, i) => {
                            const Icon = link.icon
                              ? STORE_LINK_ICONS[link.icon]
                              : null;
                            return (
                              <a
                                key={link.href}
                                className={`${
                                  i === 0
                                    ? "btn btn-project-primary"
                                    : "btn btn-project-secondary"
                                } project-store-link`}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${link.label}: ${project.title}`}
                              >
                                {Icon ? (
                                  <Icon
                                    className="project-cta-icon"
                                    aria-hidden
                                  />
                                ) : null}
                                <span>{link.label}</span>
                              </a>
                            );
                          })}
                        </div>
                      ) : null}
                      {!project.storeLinks?.length && project.liveUrl ? (
                        <a
                          className="btn btn-project-primary project-cta-link"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live demo: ${project.title}`}
                        >
                          <FiExternalLink
                            className="project-cta-icon"
                            aria-hidden
                          />
                          <span>Live demo</span>
                        </a>
                      ) : null}
                      {!project.storeLinks?.length && project.repoUrl ? (
                        <a
                          className="btn btn-project-secondary project-cta-link"
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View source code: ${project.title}`}
                        >
                          <SiGithub className="project-cta-icon" aria-hidden />
                          <span>
                            {project.liveUrl ? "Source code" : "View code"}
                          </span>
                        </a>
                      ) : null}
                      {project.contactCta && (
                        <a
                          className="btn btn-project-secondary"
                          href="#contact"
                          aria-label={`Request details about ${project.title}`}
                        >
                          Request details
                        </a>
                      )}
                    </div>
                    {schemaUrl ? (
                      <meta itemProp="url" content={schemaUrl} />
                    ) : null}
                    <meta
                      itemProp="applicationCategory"
                      content={project.type}
                    />
                    {project.caseStudy && (
                      <details className="project-case-study">
                        <summary className="project-case-study-summary">
                          Case study
                        </summary>
                        <div className="project-case-study-body">
                          <div className="case-block">
                            <h4 className="case-label">Problem</h4>
                            <p>{project.caseStudy.problem}</p>
                          </div>
                          <div className="case-block">
                            <h4 className="case-label">Solution</h4>
                            <p>{project.caseStudy.solution}</p>
                          </div>
                          <div className="case-block">
                            <h4 className="case-label">My role</h4>
                            <p>{project.caseStudy.role}</p>
                          </div>
                          <div className="case-block">
                            <h4 className="case-label">Outcome</h4>
                            <p>{project.caseStudy.outcome}</p>
                          </div>
                        </div>
                      </details>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </RevealOnScroll>

        {visible.length === 0 && (
          <p className="projects-empty">No projects in this category yet.</p>
        )}

        <div className="wave-overlay" aria-hidden="true">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path
              fill="#6bc1ff10"
              fillOpacity="1"
              d="M0,160L48,144C96,128,192,96,288,117.3C384,139,480,213,576,234.7C672,256,768,224,864,202.7C960,181,1056,171,1152,165.3C1248,160,1344,160,1392,160L1440,160V320H0Z"
            />
          </svg>
        </div>
      </section>
    </>
  );
};

export default ProjectsPage;
