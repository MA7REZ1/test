import { home } from "./home.mjs";
import { whatWeBuy } from "./what-we-buy.mjs";
import { howItWorks } from "./how-it-works.mjs";
import { contracts } from "./contracts.mjs";
import { about } from "./about.mjs";
import { certificates } from "./certificates.mjs";
import { faq } from "./faq.mjs";
import { contact } from "./contact.mjs";
import { buyComputers, buyServers, buyEcrap, writeOff } from "./services.mjs";
import { notFound } from "./notfound.mjs";

// ترتيب الصفحات هنا هو ترتيب ظهورها في sitemap.xml
export const pages = [
  home,
  whatWeBuy,
  buyComputers,
  buyServers,
  buyEcrap,
  writeOff,
  howItWorks,
  contracts,
  certificates,
  about,
  faq,
  contact,
  notFound,
];
