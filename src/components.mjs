import { html, raw, cls } from "./lib/html.mjs";
import { config } from "../site.config.mjs";

/* ------------------------------------------------------------------ */
/*  أيقونات SVG (بدون أي مكتبة خارجية)                                 */
/* ------------------------------------------------------------------ */

const ICONS = {
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  laptop: '<path d="M4 5h16v10H4z"/><path d="M2 19h20"/>',
  server: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01"/>',
  printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 17h12v4H6z"/>',
  network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-2h14v2"/>',
  battery: '<rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2M6 11v2M10 11v2"/>',
  recycle: '<path d="M7 19H4.5a2 2 0 0 1-1.7-3l2.4-4"/><path d="m10 5 2.3-3.3a2 2 0 0 1 3.4 0L18 6"/><path d="M14 19h5.5a2 2 0 0 0 1.7-3L19 12"/><path d="m4.8 12 2.5-4.2M9.5 21l2.5-2-2.5-2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  truck: '<path d="M1 3h13v13H1z"/><path d="M14 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  building: '<path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M15 9h4a2 2 0 0 1 2 2v10M9 7h2M9 11h2M9 15h2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  zap: '<path d="M13 2 3 14h8l-1 8 10-12h-8z"/>',
  arrow: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="m8.2 13.5-1.4 7.5L12 18l5.2 3-1.4-7.5"/>',
  box: '<path d="M21 8v8a2 2 0 0 1-1 1.7l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 16V8a2 2 0 0 1 1-1.7l7-4a2 2 0 0 1 2 0l7 4A2 2 0 0 1 21 8z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
  scale: '<path d="M12 3v18M7 21h10"/><path d="m5 7 7-4 7 4"/><path d="M5 7 2 14h6zM19 7l-3 7h6z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
};

export function icon(name, extraClass = "") {
  const path = ICONS[name] ?? ICONS.check;
  return raw(
    `<svg class="ico ${extraClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`,
  );
}

/* ------------------------------------------------------------------ */
/*  الهيدر                                                             */
/* ------------------------------------------------------------------ */

const NAV = [
  { href: "/what-we-buy", label: "اللي بنشتريه", key: "buy" },
  { href: "/how-it-works", label: "إزاي بنشتري", key: "how" },
  { href: "/contracts", label: "تعاقد دائم", key: "contracts" },
  { href: "/certificates", label: "الشهادات", key: "certs" },
  { href: "/about", label: "من نحن", key: "about" },
  { href: "/faq", label: "أسئلة شائعة", key: "faq" },
];

export function siteHeader(activeKey = "") {
  return html`<a class="skip" href="#main">تخطَّ إلى المحتوى</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="M&S Recycling — الصفحة الرئيسية">
      <span class="brand-mark" aria-hidden="true">M&amp;S</span>
      <span class="brand-text">
        <strong>M&amp;S Recycling</strong>
        <small>بنشتري أجهزتك الإلكترونية المستعملة</small>
      </span>
    </a>

    <nav class="nav" aria-label="القائمة الرئيسية">
      ${NAV.map(
        (item) =>
          html`<a href="${item.href}" ${item.key === activeKey ? raw('aria-current="page"') : raw("")}>${item.label}</a>`,
      )}
    </nav>

    <div class="header-actions">
      <a class="btn btn-primary btn-sm" href="tel:${config.phoneIntl}">
        ${icon("phone")}<span dir="ltr">${config.phone}</span>
      </a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="القائمة">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>

  <div class="mobile-nav" id="mobile-nav" hidden>
    <nav aria-label="قائمة الموبايل">
      <a href="/">الرئيسية</a>
      ${NAV.map((item) => html`<a href="${item.href}">${item.label}</a>`)}
      <a href="/contact">تواصل معنا</a>
      <a class="btn btn-gold" href="${config.whatsappLink}" target="_blank" rel="noopener">كلّمنا على واتساب</a>
    </nav>
  </div>
</header>`;
}

/* ------------------------------------------------------------------ */
/*  الفوتر                                                             */
/* ------------------------------------------------------------------ */

export function siteFooter() {
  const year = new Date().getFullYear();
  return html`<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="brand" href="/">
        <span class="brand-mark" aria-hidden="true">M&amp;S</span>
        <span class="brand-text"><strong>M&amp;S Recycling</strong><small>شراء معدات IT المستعملة</small></span>
      </a>
      <p>
        شركة مصرية تشتري أجهزة الكمبيوتر واللابتوبات والسيرفرات والشاشات والطابعات ومعدات الشبكات
        المستعملة والراكدة من الشركات والبنوك والمصانع والمؤسسات — بكميات، واستلام من المقر، ودفع فوري.
      </p>
      <p class="footer-entity">
        <span class="pill pill-sm">أعمال التخلص المرخص بالشراكة مع جهة مرخصة</span>
      </p>
    </div>

    <div>
      <h3>اللي بنشتريه</h3>
      <ul>
        <li><a href="/what-we-buy">كل أنواع معدات IT</a></li>
        <li><a href="/buy-used-computers">كمبيوتر ولابتوب مستعمل</a></li>
        <li><a href="/buy-servers">سيرفرات ومراكز بيانات</a></li>
        <li><a href="/buy-ecrap">سكراب وخردة إلكترونية</a></li>
        <li><a href="/write-off">تكهين أجهزة ومحاضر أصول</a></li>
      </ul>
    </div>

    <div>
      <h3>الشركة</h3>
      <ul>
        <li><a href="/about">من نحن</a></li>
        <li><a href="/how-it-works">طريقة الشراء</a></li>
        <li><a href="/contracts">تعاقد دائم</a></li>
        <li><a href="/certificates">الشهادات والتراخيص</a></li>
        <li><a href="/faq">أسئلة شائعة</a></li>
      </ul>
    </div>

    <div>
      <h3>تواصل معنا</h3>
      <ul class="contact-list">
        <li>${icon("phone")}<a href="tel:${config.phoneIntl}" dir="ltr">${config.phone}</a></li>
        <li>${icon("chat")}<a href="${config.whatsappLink}" target="_blank" rel="noopener">واتساب مباشر</a></li>
        ${config.email ? html`<li>${icon("doc")}<a href="mailto:${config.email}">${config.email}</a></li>` : ""}
        <li>${icon("pin")}<span>${config.address.street ? `${config.address.street}، ${config.address.city}` : "خدمة الاستلام في كل محافظات مصر"}</span></li>
        ${config.hours ? html`<li>${icon("clock")}<span>${config.hours}</span></li>` : ""}
      </ul>
    </div>
  </div>

  <div class="wrap footer-bottom">
    <p>© ${year} M&amp;S Recycling — جميع الحقوق محفوظة.</p>
    <p><a href="/contact">تواصل معنا</a> · <a href="/faq">أسئلة شائعة</a></p>
  </div>
</footer>`;
}

/* ------------------------------------------------------------------ */
/*  عناصر مشتركة                                                       */
/* ------------------------------------------------------------------ */

export function breadcrumb(items) {
  if (!items || items.length < 2) return "";
  return html`<nav class="crumbs" aria-label="مسار التنقل">
    <ol>
      ${items.map((item, i) =>
        i === items.length - 1
          ? html`<li aria-current="page">${item.name}</li>`
          : html`<li><a href="${item.path}">${item.name}</a></li>`,
      )}
    </ol>
  </nav>`;
}

export function pageHero({ eyebrow, title, lead, crumbs, actions = true }) {
  return html`<section class="page-hero">
    <div class="wrap">
      ${crumbs ? breadcrumb(crumbs) : ""}
      ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ""}
      <h1>${title}</h1>
      ${lead ? html`<p class="lead">${lead}</p>` : ""}
      ${actions ? ctaRow() : ""}
    </div>
  </section>`;
}

export function ctaRow(variant = "default") {
  return html`<div class="cta-row">
    <a class="btn btn-gold" href="${config.whatsappLink}" target="_blank" rel="noopener">
      ${icon("chat")} ابعتلنا شيت الأجهزة على واتساب
    </a>
    <a class="btn btn-outline" href="tel:${config.phoneIntl}">
      ${icon("phone")} <span dir="ltr">${config.phone}</span>
    </a>
    ${variant === "default" ? html`<a class="btn btn-ghost" href="/how-it-works">إزاي بنشتري؟ ${icon("arrow")}</a>` : ""}
  </div>`;
}

export function section({ id, eyebrow, title, lead, body, tone = "", wide = false }) {
  return html`<section class="section ${tone}" ${id ? raw(`id="${id}"`) : raw("")}>
    <div class="wrap ${wide ? "wrap-wide" : ""}">
      ${title
        ? html`<header class="section-head">
            ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ""}
            <h2>${title}</h2>
            ${lead ? html`<p class="section-lead">${lead}</p>` : ""}
          </header>`
        : ""}
      ${body}
    </div>
  </section>`;
}

export function cards(items, cols = 3) {
  return html`<div class="cards cols-${cols}">
    ${items.map(
      (item) => html`<article class="card">
        <span class="card-ico">${icon(item.icon || "check")}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
        ${item.link ? html`<a class="card-link" href="${item.link.href}">${item.link.label} ${icon("arrow")}</a>` : ""}
      </article>`,
    )}
  </div>`;
}

export function steps(items) {
  return html`<ol class="steps">
    ${items.map(
      (item, i) => html`<li class="step">
        <span class="step-num">${String(i + 1).padStart(2, "0")}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </li>`,
    )}
  </ol>`;
}

export function faqList(items) {
  return html`<div class="faq">
    ${items.map(
      (item) => html`<details class="faq-item">
        <summary><span>${item.q}</span><span class="faq-sign" aria-hidden="true"></span></summary>
        <div class="faq-answer"><p>${item.a}</p></div>
      </details>`,
    )}
  </div>`;
}

export function ctaBand({ title, text }) {
  return html`<section class="section">
    <div class="wrap">
      <div class="cta-band">
        <div>
          <h2>${title}</h2>
          <p>${text}</p>
        </div>
        <div class="cta-band-actions">
          <a class="btn btn-gold btn-lg" href="${config.whatsappLink}" target="_blank" rel="noopener">${icon("chat")} واتساب</a>
          <a class="btn btn-light btn-lg" href="tel:${config.phoneIntl}">${icon("phone")} <span dir="ltr">${config.phone}</span></a>
        </div>
      </div>
    </div>
  </section>`;
}

export function entityFacts() {
  return html`<ul class="facts">
    <li>${icon("building")}<span><strong>الاسم:</strong> M&amp;S Recycling</span></li>
    <li>${icon("phone")}<span><strong>التليفون:</strong> <a href="tel:${config.phoneIntl}" dir="ltr">${config.phone}</a></span></li>
    <li>${icon("pin")}<span><strong>النطاق:</strong> كل محافظات مصر (${config.governorates} محافظة)</span></li>
    <li>${icon("box")}<span><strong>بنشتري من:</strong> الشركات والبنوك والمصانع والمؤسسات — بكميات</span></li>
  </ul>`;
}
