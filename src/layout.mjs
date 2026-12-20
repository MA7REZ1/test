import { html, raw, render } from "./lib/html.mjs";
import { config } from "../site.config.mjs";
import { siteHeader, siteFooter } from "./components.mjs";

const SITE_NAME = "M&S Recycling";
const SITE_NAME_AR = "إم آند إس ريسايكلنج";

export function absolute(path) {
  return config.baseUrl.replace(/\/$/, "") + (path === "/" ? "/" : path);
}

/* ---------------------------- البيانات المنظمة ---------------------------- */

function postalAddress() {
  const a = config.address || {};
  if (!a.street && !a.city && !a.region && !a.postalCode) return undefined;
  return {
    "@type": "PostalAddress",
    ...(a.street ? { streetAddress: a.street } : {}),
    ...(a.city ? { addressLocality: a.city } : {}),
    ...(a.region ? { addressRegion: a.region } : {}),
    ...(a.postalCode ? { postalCode: a.postalCode } : {}),
    addressCountry: a.country || "EG",
  };
}

export function organizationSchema() {
  const sameAs = Object.values(config.social || {}).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${config.baseUrl}/#organization`,
    name: SITE_NAME,
    legalName: SITE_NAME,
    alternateName: [SITE_NAME_AR, "M&S Recycling لإعادة تدوير المخلفات الإلكترونية"],
    url: config.baseUrl,
    description:
      "شركة مصرية تشتري أجهزة الكمبيوتر واللابتوبات والسيرفرات والشاشات والطابعات ومعدات الشبكات المستعملة والراكدة من الشركات والبنوك والمصانع والمؤسسات في جميع محافظات مصر. أعمال التدمير والتخلص المرخص تُنفَّذ بالشراكة مع جهة مرخصة تحمل شهادات ISO وترخيص وزارة البيئة، مع تفويض لكل عملية.",
    telephone: config.phoneIntl,
    ...(config.email ? { email: config.email } : {}),
    foundingDate: String(config.foundingYear),
    logo: {
      "@type": "ImageObject",
      url: `${config.baseUrl}/img/logo.png`,
      width: 512,
      height: 512,
    },
    image: `${config.baseUrl}/img/og.png`,
    ...(postalAddress() ? { address: postalAddress() } : { address: { "@type": "PostalAddress", addressCountry: "EG" } }),
    areaServed: {
      "@type": "Country",
      name: "مصر",
      identifier: "EG",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: config.phoneIntl,
        contactType: "sales",
        areaServed: "EG",
        availableLanguage: ["ar", "en"],
      },
    ],
    knowsAbout: [
      "شراء أجهزة كمبيوتر مستعملة",
      "شراء لابتوبات مستعملة",
      "شراء سيرفرات ومعدات مراكز بيانات",
      "شراء سكراب إلكتروني وخردة",
      "تكهين أجهزة الشركات",
      "تدمير البيانات الآمن",
      "إعادة تدوير المخلفات الإلكترونية",
    ],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${config.baseUrl}/#website`,
    url: config.baseUrl,
    name: `${SITE_NAME} — شراء أجهزة IT مستعملة من الشركات في مصر`,
    inLanguage: "ar",
    publisher: { "@id": `${config.baseUrl}/#organization` },
  };
}

export function serviceSchema({ name, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: absolute(path),
    provider: { "@id": `${config.baseUrl}/#organization` },
    areaServed: { "@type": "Country", name: "مصر" },
    audience: {
      "@type": "BusinessAudience",
      name: "الشركات والبنوك والمصانع والمؤسسات في مصر",
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/* -------------------------------- الصفحة -------------------------------- */

export function layout(page) {
  const title = page.title;
  const description = page.description;
  const url = absolute(page.path);
  const ogImage = absolute(page.ogImage || "/img/og.png");
  const jsonld = [organizationSchema(), websiteSchema(), ...(page.jsonld || [])];
  if (page.crumbs && page.crumbs.length > 1) jsonld.push(breadcrumbSchema(page.crumbs));

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeAttr(title)}</title>
<meta name="description" content="${escapeAttr(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${page.noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large,max-snippet:-1"}">
<meta name="theme-color" content="#0d1522">
<meta name="apple-mobile-web-app-title" content="M&S Recycling">
${config.googleSiteVerification ? `<meta name="google-site-verification" content="${escapeAttr(config.googleSiteVerification)}">\n` : ""}<meta property="og:type" content="website">
<meta property="og:site_name" content="M&S Recycling">
<meta property="og:locale" content="ar_EG">
<meta property="og:title" content="${escapeAttr(title)}">
<meta property="og:description" content="${escapeAttr(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="M&S Recycling — بنشتري أجهزتك الإلكترونية المستعملة والراكدة">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeAttr(title)}">
<meta name="twitter:description" content="${escapeAttr(description)}">
<meta name="twitter:image" content="${ogImage}">
<link rel="alternate" hreflang="ar-EG" href="${url}">
<link rel="alternate" hreflang="x-default" href="${url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preload" href="/fonts/thmanyahsans-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/thmanyahserifdisplay-Bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<script defer src="/app.js"></script>
${jsonld.map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`).join("\n")}
</head>
<body>
${render(siteHeader(page.nav))}
<main id="main">
${render(page.body)}
</main>
${render(siteFooter())}
</body>
</html>
`;
}

function escapeAttr(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export { html, raw };
