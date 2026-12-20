// سكربت صغير: قائمة الموبايل + تحويل الفورم لرسالة واتساب جاهزة
(function () {
  "use strict";

  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("mobile-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      nav.hidden = open;
    });
  }

  var form = document.querySelector("form[data-wa-form]");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var lines = ["طلب تعاقد من الموقع"];
    var labels = {
      company: "الشركة",
      contact: "اسم المسؤول",
      phone: "التليفون",
      sector: "النشاط",
      governorate: "المحافظة",
      devices: "الأجهزة المتاحة",
      quantity: "الكمية التقديرية",
      notes: "ملاحظات",
    };
    Object.keys(labels).forEach(function (key) {
      var value = (data.get(key) || "").toString().trim();
      if (value) lines.push(labels[key] + ": " + value);
    });

    var number = form.getAttribute("data-wa-number") || "";
    var url = "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");

    var done = form.querySelector("[data-form-done]");
    if (done) done.hidden = false;
  });
})();
