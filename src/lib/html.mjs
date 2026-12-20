// أدوات بسيطة لبناء HTML بأمان (أي قيمة بتتحط في القالب بتتهرّب أوتوماتيك)

const RAW = Symbol("raw");

export function raw(value) {
  return { [RAW]: String(value ?? "") };
}

export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

export function render(value) {
  if (value === null || value === undefined || value === false) return "";
  if (Array.isArray(value)) return value.map(render).join("");
  if (typeof value === "object" && RAW in value) return value[RAW];
  return esc(value);
}

export function html(strings, ...values) {
  let out = strings[0];
  for (let i = 0; i < values.length; i += 1) {
    out += render(values[i]) + strings[i + 1];
  }
  return raw(out);
}

export function cls(...parts) {
  return parts.filter(Boolean).join(" ");
}
