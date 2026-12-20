import { html } from "../lib/html.mjs";
import { config } from "../../site.config.mjs";
import { ctaBand, entityFacts, icon, pageHero, section } from "../components.mjs";

const crumbs = [
  { name: "الرئيسية", path: "/" },
  { name: "تواصل معنا", path: "/contact" },
];

export const contact = {
  path: "/contact",
  nav: "contact",
  title: "تواصل معنا | M&S Recycling لشراء معدات IT المستعملة",
  description:
    "كلّم M&S Recycling: " + config.phone + " — واتساب مباشر لبيع أجهزة شركتك المستعملة والراكدة. بنشتري في كل محافظات مصر، والاستلام من مقركم، والمعاينة مجانية.",
  priority: "0.7",
  crumbs,
  body: html`${pageHero({
    eyebrow: "تواصل معنا",
    title: "كلّمنا على طول — بنرد على واتساب",
    lead: "أسرع طريقة إنك تبيع أجهزة شركتك هي رسالة واتساب فيها قايمة الأصناف أو صور الأجهزة. لو مش عندك قايمة، ابعت صورة واحدة وبنكمّل معاك.",
    crumbs,
    actions: false,
  })}

${section({
  body: html`<div class="cards cols-3">
    <div class="card">
      <span class="card-ico">${icon("chat")}</span>
      <h3>واتساب</h3>
      <p>ابعت شيت الأجهزة أو صورها، وبنرد بعرض سعر.</p>
      <p style="margin-top:12px"><a class="btn btn-gold btn-sm" href="${config.whatsappLink}" target="_blank" rel="noopener">افتح واتساب</a></p>
    </div>
    <div class="card">
      <span class="card-ico">${icon("phone")}</span>
      <h3>تليفون</h3>
      <p><a href="tel:${config.phoneIntl}" dir="ltr">${config.phone}</a></p>
      <p style="margin-top:12px"><a class="btn btn-outline btn-sm" href="tel:${config.phoneIntl}">اتصل الآن</a></p>
    </div>
    <div class="card">
      <span class="card-ico">${icon("doc")}</span>
      <h3>تعاقد دائم</h3>
      <p>لو عايز اتفاقية شراء دورية لأجهزة الشركة.</p>
      <p style="margin-top:12px"><a class="btn btn-outline btn-sm" href="/contracts">طلب تعاقد</a></p>
    </div>
  </div>`,
})}

${section({
  tone: "tone-soft",
  title: "بيانات الشركة",
  body: html`${entityFacts()}
  <div class="table-wrap" style="margin-top:16px">
    <table>
      <tbody>
        <tr><th>التليفون</th><td><a href="tel:${config.phoneIntl}" dir="ltr">${config.phone}</a></td></tr>
        <tr><th>واتساب</th><td><a href="${config.whatsappLink}" target="_blank" rel="noopener">رابط محادثة مباشرة</a></td></tr>
        ${config.email ? html`<tr><th>الإيميل</th><td><a href="mailto:${config.email}">${config.email}</a></td></tr>` : ""}
        ${config.address.street || config.address.city
          ? html`<tr><th>العنوان</th><td>${[config.address.street, config.address.city, config.address.region].filter(Boolean).join("، ")}</td></tr>`
          : ""}
        ${config.hours ? html`<tr><th>مواعيد العمل</th><td>${config.hours}</td></tr>` : ""}
        <tr><th>النطاق</th><td>جميع محافظات مصر (${config.governorates} محافظة) — الاستلام من المقر</td></tr>
        <tr><th>بنشتري من</th><td>الشركات والبنوك والمصانع والمؤسسات بكميات — مش من الأفراد</td></tr>
      </tbody>
    </table>
  </div>`,
})}

${section({
  title: "قبل ما تتواصل، جهّز دي",
  body: html`<div class="prose">
    <ul>
      <li>قايمة بالأصناف والكميات (حتى لو تقريبية).</li>
      <li>الماركة والموديل لو متاح — بيسرّع التقييم جدًا.</li>
      <li>حالة الأجهزة بشكل عام: شغالة، ناقصة، عطلانة.</li>
      <li>المحافظة والعنوان اللي هنستلم منه.</li>
      <li>لو الأجهزة أصول في الدفاتر: الأرقام التسلسلية أو أكواد الأصول.</li>
    </ul>
    <p>
      مش لازم تكون كل دي جاهزة — ابعت اللي عندك وبنكمّل الباقي معاك. شوف
      <a href="/how-it-works">طريقة الشراء</a> لتفاصيل كل خطوة.
    </p>
  </div>`,
})}

${ctaBand({
  title: "جاهز تبعت الشيت؟",
  text: "رسالة واحدة على واتساب كفاية نبدأ بيها. المعاينة مجانية والعرض من غير التزام.",
})}`,
};
