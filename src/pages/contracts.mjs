import { html, raw } from "../lib/html.mjs";
import { config } from "../../site.config.mjs";
import { ctaBand, icon, pageHero, section } from "../components.mjs";

const crumbs = [
  { name: "الرئيسية", path: "/" },
  { name: "تعاقد دائم", path: "/contracts" },
];

function field(name, label, { type = "text", placeholder = "", textarea = false, required = false, ltr = false } = {}) {
  return html`<div class="field">
    <label for="f-${name}">${label}${required ? raw(" *") : ""}</label>
    ${textarea
      ? html`<textarea id="f-${name}" name="${name}" placeholder="${placeholder}" ${required ? raw("required") : raw("")}></textarea>`
      : html`<input id="f-${name}" name="${name}" type="${type}" placeholder="${placeholder}" ${required ? raw("required") : raw("")} ${ltr ? raw('dir="ltr"') : raw("")}>`}
  </div>`;
}

export const contracts = {
  path: "/contracts",
  nav: "contracts",
  title: "تعاقد دائم لشراء أجهزة الشركة الراكدة | M&S Recycling",
  description:
    "اتفاقية شراء دورية لأجهزة شركتك المستعملة: استلام منتظم من المقر، سعر متفق عليه، ومحاضر استلام وتكهين. اطلب تعاقد مع M&S Recycling.",
  priority: "0.7",
  crumbs,
  body: html`${pageHero({
    eyebrow: "تعاقد دائم",
    title: "اتفاقية شراء دورية لأجهزة شركتك",
    lead: "بدل ما تدور على حد يشتري كل مرة، بنتفق على اتفاقية: نستلم منكم على جدول منتظم، بسعر متفق عليه، وبمحاضر استلام وتكهين في كل مرة. مناسبة للبنوك والمصانع والشركات اللي أجهزتها بتتجدد باستمرار.",
    crumbs,
  })}

${section({
  body: html`<div class="two-col">
    <div class="prose">
      <h2>الاتفاقية بتغطي إيه؟</h2>
      <p>
        الاتفاقية مش عقد بيع لشحنة واحدة — دي إطار لتعامل مستمر. بنحدد فيها أنواع الأجهزة اللي
        بتخرج من الخدمة عندكم، ودورية الاستلام (شهري، ربع سنوي، أو حسب الحاجة)، وآلية التسعير،
        والمسؤول من كل طرف.
      </p>
      <ul>
        <li><strong>جدول استلام:</strong> نتفق على مواعيد ثابتة، وبنستلم من المقر في المواعيد دي.</li>
        <li><strong>آلية تسعير:</strong> سعر متفق عليه لكل نوع أو تقييم لكل شحنة قبل الاستلام.</li>
        <li><strong>محضر ومستندات:</strong> محضر استلام وتكهين في كل عملية، وشهادة تدمير بيانات عند الحاجة.</li>
        <li><strong>أولوية:</strong> العملاء المتعاقدين ليهم أولوية في المعاينة والاستلام.</li>
      </ul>

      <h2>بتفيد مين؟</h2>
      <p>
        البنوك والمصانع والشركات الكبيرة اللي عندها قسم IT بيجدّد على دفعات، أو فروع بتتغير أجهزتها
        بشكل دوري، أو مستشفيات وشركات اتصالات عندها معدات بتخرج من الخدمة باستمرار. بدل ما كل مرة
        تدور على مشتري وتتفاوض من الأول، الاتفاقية بتخلي العملية إجراء معروف.
      </p>

      <h2>وبتحميك من إيه؟</h2>
      <p>
        من تراكم الأجهزة في المخزن، ومن خروجها بطريقة غير موثقة، ومن إن جهاز فيه بيانات شركة يمشي
        لجهة غير معروفة. كل عملية في الاتفاقية ليها مستند وليها مسار واضح.
      </p>
    </div>

    <aside class="aside-card">
      <h3>مزايا التعاقد</h3>
      <ul>
        <li>${icon("check")} استلام منتظم من المقر</li>
        <li>${icon("check")} سعر متفق عليه مقدمًا</li>
        <li>${icon("check")} محاضر استلام وتكهين لكل عملية</li>
        <li>${icon("check")} شهادة تدمير بيانات</li>
        <li>${icon("check")} تفويض من جهة مرخصة لكل عملية</li>
        <li>${icon("check")} أولوية في المعاينة</li>
        <li>${icon("check")} تغطية كل المحافظات</li>
      </ul>
      <p style="margin:16px 0 0;font-size:0.9rem;color:var(--muted)">
        عايز تسأل الأول؟ <a href="${config.whatsappLink}" target="_blank" rel="noopener">كلّمنا على واتساب</a>
        أو اتصل على <a href="tel:${config.phoneIntl}" dir="ltr">${config.phone}</a>.
      </p>
    </aside>
  </div>`,
})}

${section({
  tone: "tone-soft",
  title: "طلب تعاقد",
  lead: "املأ البيانات وابعت — الرسالة بتوصلنا على واتساب جاهزة، وبنرد خلال 24 ساعة في أيام العمل.",
  body: html`<div class="form-card">
    <form data-wa-form data-wa-number="${config.whatsappNumber}" novalidate>
      <div class="form-row">
        ${field("company", "اسم الشركة", { required: true, placeholder: "اسم الجهة" })}
        ${field("sector", "النشاط", { placeholder: "بنك / مصنع / شركة..." })}
      </div>
      <div class="form-row">
        ${field("contact", "اسم المسؤول", { required: true })}
        ${field("phone", "رقم التليفون", { type: "tel", required: true, ltr: true, placeholder: "01xxxxxxxxx" })}
      </div>
      <div class="form-row">
        ${field("governorate", "المحافظة", { placeholder: "القاهرة / الجيزة / الإسكندرية..." })}
        ${field("quantity", "الكمية التقديرية", { placeholder: "مثال: 40 جهاز" })}
      </div>
      ${field("devices", "أنواع الأجهزة المتاحة", { textarea: true, required: true, placeholder: "كمبيوترات، لابتوبات، سيرفرات، سويتشات، شاشات، طابعات..." })}
      ${field("notes", "ملاحظات إضافية", { textarea: true, placeholder: "دورية الاستلام المطلوبة، أو أي تفاصيل تهمنا" })}

      <button class="btn btn-gold" type="submit">${icon("chat")} ابعت الطلب على واتساب</button>
      <p class="form-note">
        الضغط على الزرار بيفتح واتساب برسالة جاهزة فيها البيانات اللي كتبتها. مفيش أي بيانات بتتخزن
        على الموقع.
      </p>
      <p class="form-note" data-form-done hidden style="color:var(--gold)">
        لو واتساب مفتحش، ابعتلنا على <a href="${config.whatsappLink}" target="_blank" rel="noopener">الرابط ده</a>
        أو اتصل على <a href="tel:${config.phoneIntl}" dir="ltr">${config.phone}</a>.
      </p>
    </form>
  </div>`,
})}

${ctaBand({
  title: "مش محتاج اتفاقية، عايز تبيع شحنة واحدة؟",
  text: "برضه بنشتري. ابعت شيت الأجهزة وبنبعت عرض سعر.",
})}`,
};
