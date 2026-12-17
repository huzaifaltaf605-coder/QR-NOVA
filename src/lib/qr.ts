// QR content rules and rendering. Everything here runs in the visitor's browser.

export type QrType = "url" | "wifi" | "text" | "email" | "phone" | "contact";
export type WifiSecurity = "WPA" | "WEP" | "nopass";
export type ErrorLevel = "L" | "M" | "Q" | "H";

export interface QrForm {
  url: string;
  ssid: string;
  password: string;
  security: WifiSecurity;
  hidden: boolean;
  text: string;
  email: string;
  subject: string;
  message: string;
  phone: string;
  name: string;
  contactPhone: string;
  contactEmail: string;
  organization: string;
}

export const emptyForm: QrForm = {
  url: "",
  ssid: "",
  password: "",
  security: "WPA",
  hidden: false,
  text: "",
  email: "",
  subject: "",
  message: "",
  phone: "",
  name: "",
  contactPhone: "",
  contactEmail: "",
  organization: "",
};

export type PayloadResult =
  | { ok: true; content: string }
  | { ok: false; field: keyof QrForm; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s\-().]+$/;
export const MAX_TEXT_LENGTH = 1500;

function fail(field: keyof QrForm, error: string): PayloadResult {
  return { ok: false, field, error };
}

export function normalizeUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw || /\s/.test(raw)) return null;
  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`;
  let parsed: URL;
  try {
    parsed = new URL(withScheme);
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
  const host = parsed.hostname;
  if (host !== "localhost" && !/^[^.]+(\.[^.]+)+$/.test(host)) return null;
  return parsed.toString();
}

function normalizePhone(input: string): string | null {
  const raw = input.trim();
  if (!raw || !PHONE_RE.test(raw)) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 3 || digits.length > 15) return null;
  return `${raw.startsWith("+") ? "+" : ""}${digits}`;
}

function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

function escapeVcard(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/([;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
}

export function buildPayload(type: QrType, form: QrForm): PayloadResult {
  switch (type) {
    case "url": {
      if (!form.url.trim()) return fail("url", "Enter a website address.");
      const url = normalizeUrl(form.url);
      if (!url) return fail("url", "Enter a valid website address, like https://example.com.");
      return { ok: true, content: url };
    }
    case "wifi": {
      const ssid = form.ssid.trim();
      if (!ssid) return fail("ssid", "Enter the network name (SSID).");
      if (form.security !== "nopass") {
        if (!form.password) return fail("password", "Enter the Wi-Fi password.");
        if (form.security === "WPA" && form.password.length < 8) {
          return fail("password", "WPA passwords have at least 8 characters.");
        }
      }
      const parts = [`T:${form.security}`, `S:${escapeWifi(ssid)}`];
      if (form.security !== "nopass") parts.push(`P:${escapeWifi(form.password)}`);
      if (form.hidden) parts.push("H:true");
      return { ok: true, content: `WIFI:${parts.join(";")};;` };
    }
    case "text": {
      if (!form.text.trim()) return fail("text", "Enter some text.");
      if (form.text.length > MAX_TEXT_LENGTH) {
        return fail("text", `Keep the text under ${MAX_TEXT_LENGTH} characters.`);
      }
      return { ok: true, content: form.text };
    }
    case "email": {
      const email = form.email.trim();
      if (!email) return fail("email", "Enter an email address.");
      if (!EMAIL_RE.test(email)) return fail("email", "Enter a valid email address.");
      const query: string[] = [];
      if (form.subject.trim()) query.push(`subject=${encodeURIComponent(form.subject.trim())}`);
      if (form.message.trim()) query.push(`body=${encodeURIComponent(form.message)}`);
      return { ok: true, content: `mailto:${email}${query.length ? `?${query.join("&")}` : ""}` };
    }
    case "phone": {
      if (!form.phone.trim()) return fail("phone", "Enter a phone number.");
      const phone = normalizePhone(form.phone);
      if (!phone) return fail("phone", "Enter a valid phone number, like +1 555 123 4567.");
      return { ok: true, content: `tel:${phone}` };
    }
    case "contact": {
      const name = form.name.trim();
      if (!name) return fail("name", "Enter the contact's full name.");
      let phone: string | null = null;
      if (form.contactPhone.trim()) {
        phone = normalizePhone(form.contactPhone);
        if (!phone) return fail("contactPhone", "Enter a valid phone number.");
      }
      const email = form.contactEmail.trim();
      if (email && !EMAIL_RE.test(email)) return fail("contactEmail", "Enter a valid email address.");
      if (!phone && !email) return fail("contactPhone", "Add a phone number or an email address.");
      const pieces = name.split(/\s+/);
      const last = pieces.length > 1 ? (pieces.pop() ?? "") : "";
      const first = pieces.join(" ");
      const lines = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `N:${escapeVcard(last)};${escapeVcard(first)};;;`,
        `FN:${escapeVcard(name)}`,
      ];
      if (form.organization.trim()) lines.push(`ORG:${escapeVcard(form.organization.trim())}`);
      if (phone) lines.push(`TEL;TYPE=CELL:${phone}`);
      if (email) lines.push(`EMAIL:${email}`);
      lines.push("END:VCARD");
      return { ok: true, content: lines.join("\n") };
    }
  }
}

function luminance(hex: string): number {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex.trim());
  if (!m) return 0;
  const channel = (value: string | undefined) => {
    const c = parseInt(value ?? "0", 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(m[1]) + 0.7152 * channel(m[2]) + 0.0722 * channel(m[3]);
}

/** WCAG contrast ratio between two hex colors (1 to 21). */
export function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Scanners need clear contrast between the code and its background. */
export const MIN_CONTRAST = 3;
const QUIET_ZONE = 4;

type QrLibrary = typeof import("qrcode");

export interface RenderOptions {
  content: string;
  foreground: string;
  background: string;
  level: ErrorLevel;
  size: number;
  logo?: string | null;
}

export async function buildQrSvg(options: RenderOptions): Promise<{ svg: string; level: ErrorLevel }> {
  // Loaded on demand so the library stays out of the server render.
  const mod: unknown = await import("qrcode");
  const lib = mod as { default?: QrLibrary } & Partial<QrLibrary>;
  const create = lib.default?.create ?? lib.create;
  if (!create) throw new Error("The QR library failed to load");
  // A logo covers part of the code, so it always uses the strongest error correction.
  const level: ErrorLevel = options.logo ? "H" : options.level;
  const qr = create(options.content, { errorCorrectionLevel: level });
  const count = qr.modules.size;
  const data = qr.modules.data;
  const total = count + QUIET_ZONE * 2;

  let path = "";
  for (let row = 0; row < count; row++) {
    let col = 0;
    while (col < count) {
      if (!data[row * count + col]) {
        col++;
        continue;
      }
      const start = col;
      while (col < count && data[row * count + col]) col++;
      path += `M${start + QUIET_ZONE} ${row + QUIET_ZONE}h${col - start}v1h-${col - start}z`;
    }
  }

  let logoMarkup = "";
  if (options.logo) {
    const logoSize = total * 0.2;
    const pad = total * 0.025;
    const boxSize = logoSize + pad * 2;
    const boxStart = (total - boxSize) / 2;
    const logoStart = (total - logoSize) / 2;
    logoMarkup =
      `<rect x="${boxStart}" y="${boxStart}" width="${boxSize}" height="${boxSize}" rx="${pad * 1.5}" fill="${options.background}"/>` +
      `<image href="${options.logo}" x="${logoStart}" y="${logoStart}" width="${logoSize}" height="${logoSize}" preserveAspectRatio="xMidYMid meet"/>`;
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${options.size}" height="${options.size}" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges">` +
    `<rect width="${total}" height="${total}" fill="${options.background}"/>` +
    `<path d="${path}" fill="${options.foreground}"/>` +
    logoMarkup +
    `</svg>`;
  return { svg, level };
}

export function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** Browser only: draws the SVG onto a canvas and returns a PNG. */
export function svgToPngBlob(svg: string, size: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas is not available"));
        return;
      }
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(image, 0, 0, size, size);
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNG export failed"))), "image/png");
    };
    image.onerror = () => reject(new Error("Could not draw the QR code"));
    image.src = svgToDataUrl(svg);
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
