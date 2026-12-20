import { html } from "../lib/html.mjs";
import { config } from "../../site.config.mjs";
import { ctaRow, icon } from "../components.mjs";

export const notFound = {
  path: "/404",
  title: "الصفحة غير موجودة | M&S Recycling",
  description: "الصفحة اللي بتدور عليها مش موجودة. ارجع للرئيسية أو كلّمنا على واتساب.",
  noindex: true,
  body: html`<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">404</p>
    <h1>الصفحة دي مش موجودة</h1>
    <p class="lead">
      يمكن اللينك قديم أو الصفحة اتشالت. الأهم إننا لسه بنشتري أجهزة الشركات المستعملة والراكدة —
      تقدر تبدأ من الرئيسية أو تكلّمنا على طول.
    </p>
    ${ctaRow("compact")}
    <p style="margin-top:26px">
      <a href="/what-we-buy">اللي بنشتريه</a> · <a href="/how-it-works">طريقة الشراء</a> ·
      <a href="/faq">أسئلة شائعة</a> · <a href="/contact">تواصل معنا</a>
    </p>
    <p style="color:var(--muted);font-size:0.9rem">
      ${icon("phone")} <a href="tel:${config.phoneIntl}" dir="ltr">${config.phone}</a>
    </p>
  </div>
</section>`,
};
