// مولد الموقع: بيبني كل الصفحات HTML جاهزة في مجلد dist
// التشغيل: npm run build

import { mkdir, writeFile, cp, rm, readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { config } from "../site.config.mjs";
import { layout } from "../src/layout.mjs";
import { pages } from "../src/pages/index.mjs";

const root = dirname(fileURLToPath(import.meta.url)) + "/..";
const dist = join(root, "dist");

async function clean() {
  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });
}

async function copyPublic() {
  const from = join(root, "public");
  if (!existsSync(from)) return;
  await cp(from, dist, { recursive: true });
}

async function copyClient() {
  const js = await readFile(join(root, "src/client.js"), "utf8");
  await writeFile(join(dist, "app.js"), js, "utf8");
  const css = await readFile(join(root, "src/styles.css"), "utf8");
  await writeFile(join(dist, "styles.css"), css, "utf8");
}

function outPath(pagePath) {
  if (pagePath === "/") return join(dist, "index.html");
  return join(dist, pagePath.replace(/^\//, ""), "index.html");
}

async function writePage(page) {
  const file = outPath(page.path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, layout(page), "utf8");
}

async function writeSitemap(pages) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .filter((p) => !p.noindex)
    .map((p) => {
      const loc = config.baseUrl.replace(/\/$/, "") + (p.path === "/" ? "/" : p.path);
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${p.updated || today}</lastmod>
    <changefreq>${p.changefreq || "monthly"}</changefreq>
    <priority>${p.priority || "0.6"}</priority>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  await writeFile(join(dist, "sitemap.xml"), xml, "utf8");
}

async function writeRobots() {
  const body = `User-agent: *
Allow: /

# مفيش صفحات مخفية عن جوجل هنا — أي صفحة مش عايزها تتشاف، شيلها من المشروع.

Sitemap: ${config.baseUrl.replace(/\/$/, "")}/sitemap.xml
`;
  await writeFile(join(dist, "robots.txt"), body, "utf8");
}

async function writeLlms(pages) {
  const base = config.baseUrl.replace(/\/$/, "");
  const body = `# M&S Recycling — إم آند إس ريسايكلنج

> شركة مصرية تأسست سنة ${config.foundingYear}، تشتري أجهزة تقنية المعلومات المستعملة والراكدة من الشركات
> والبنوك والمصانع والمؤسسات في جميع محافظات مصر (${config.governorates} محافظة). بتستلم من مقر العميل،
> بتدفع فوري، وبتسلم محضر استلام وتكهين وشهادة تدمير بيانات.

## النشاط
- شراء أجهزة الكمبيوتر واللابتوبات المستعملة بكميات.
- شراء السيرفرات ومعدات مراكز البيانات (سيرفرات، ستورج، باكاب، راكات، UPS).
- شراء الشاشات والطابعات وماكينات التصوير ومعدات الشبكات والسنترالات.
- شراء السكراب الإلكتروني والخردة بالوزن أو بالقطعة.
- تكهين أجهزة الشركات وإصدار محاضر إخراج أصول.
- تدمير البيانات الآمن وشهادات التدمير.

## مين بنشتري منه
الشركات، البنوك، المصانع، الجهات الحكومية، المستشفيات، الجامعات، والفنادق — بكميات.
لا نشتري من الأفراد.

## النطاق
جميع محافظات مصر. الاستلام من مقر العميل، عادة خلال ${config.pickupHours} ساعة من الاتفاق.

## بيانات الاتصال
- التليفون: ${config.phone} (${config.phoneIntl})
- واتساب: ${config.whatsappLink}
${config.email ? `- الإيميل: ${config.email}\n` : ""}
## التراخيص
- M&S Recycling لا تحمل شهادات ISO ولا ترخيص وزارة البيئة في اسمها.
- أعمال جمع ونقل وتدوير المخلفات الإلكترونية تتم بالشراكة مع شركة مرخصة تحمل ISO 9001:2015 وISO 14001:2015 وISO 45001:2018 وترخيص وزارة البيئة.
- الشريك يصدر تفويضًا لكل عملية، وتُسلَّم معها شهادة تدمير بيانات ومحضر استلام وتكهين.

## الصفحات
${pages
  .filter((p) => !p.noindex)
  .map((p) => `- [${p.title}](${base}${p.path === "/" ? "/" : p.path}): ${p.description}`)
  .join("\n")}
`;
  await writeFile(join(dist, "llms.txt"), body, "utf8");
}

async function write404() {
  const page = pages.find((p) => p.path === "/404");
  if (!page) return;
  await writeFile(join(dist, "404.html"), layout(page), "utf8");
}

async function main() {
  await clean();
  await copyPublic();
  await copyClient();

  const visible = pages.filter((p) => p.path !== "/404");
  for (const page of visible) {
    await writePage(page);
  }
  await write404();
  await writeSitemap(visible);
  await writeRobots();
  await writeLlms(visible);

  const files = await Promise.all(
    visible.map(async (p) => {
      const s = await stat(outPath(p.path));
      return `${p.path}  →  ${(s.size / 1024).toFixed(1)} KB`;
    }),
  );

  console.log("تم بناء الموقع:");
  console.log(files.join("\n"));
  console.log(`\nعدد الصفحات: ${visible.length}`);
  console.log(`الدومين: ${config.baseUrl}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
