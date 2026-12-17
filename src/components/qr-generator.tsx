import {
  Check,
  CircleAlert,
  Copy,
  Download,
  Link2,
  Mail,
  Phone,
  QrCode,
  RefreshCw,
  RotateCcw,
  Type,
  Upload,
  User,
  Wifi,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

import {
  buildPayload,
  buildQrSvg,
  contrastRatio,
  downloadBlob,
  emptyForm,
  MIN_CONTRAST,
  svgToDataUrl,
  svgToPngBlob,
  type ErrorLevel,
  type QrForm,
  type QrType,
  type WifiSecurity,
} from "@/lib/qr";

const types: { id: QrType; label: string; icon: typeof Link2 }[] = [
  { id: "url", label: "Website", icon: Link2 },
  { id: "wifi", label: "Wi-Fi", icon: Wifi },
  { id: "text", label: "Text", icon: Type },
  { id: "email", label: "Email", icon: Mail },
  { id: "phone", label: "Phone", icon: Phone },
  { id: "contact", label: "Contact", icon: User },
];

const sizes = [128, 256, 512] as const;
const levels: { id: ErrorLevel; label: string }[] = [
  { id: "L", label: "Low (7%)" },
  { id: "M", label: "Medium (15%)" },
  { id: "Q", label: "Quartile (25%)" },
  { id: "H", label: "High (30%)" },
];

const DEFAULT_FG = "#0f172a";
const DEFAULT_BG = "#ffffff";
const MAX_LOGO_BYTES = 1024 * 1024;

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-card px-3.5 text-sm text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/25 aria-invalid:border-destructive";

interface Result {
  svg: string;
  png: Blob;
  content: string;
  type: QrType;
  size: number;
  level: ErrorLevel;
}

type Status = { kind: "success" | "error"; text: string } | null;

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string | undefined;
  hint?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      {children({ id, "aria-invalid": Boolean(error), ...(describedBy ? { "aria-describedby": describedBy } : {}) })}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function QrGenerator() {
  const [type, setType] = useState<QrType>("url");
  const [form, setForm] = useState<QrForm>(emptyForm);
  const [foreground, setForeground] = useState(DEFAULT_FG);
  const [background, setBackground] = useState(DEFAULT_BG);
  const [size, setSize] = useState<number>(256);
  const [level, setLevel] = useState<ErrorLevel>("M");
  const [logo, setLogo] = useState<{ dataUrl: string; name: string } | null>(null);
  const [fieldError, setFieldError] = useState<{ field: keyof QrForm; error: string } | null>(null);
  const [status, setStatus] = useState<Status>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const logoInput = useRef<HTMLInputElement>(null);
  const runId = useRef(0);

  const set = <K extends keyof QrForm>(key: K, value: QrForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (fieldError?.field === key) setFieldError(null);
  };
  const errorFor = (key: keyof QrForm) => (fieldError?.field === key ? fieldError.error : undefined);

  async function render(content: string, contentType: QrType, announce: string | null) {
    if (contrastRatio(foreground, background) < MIN_CONTRAST) {
      setStatus({
        kind: "error",
        text: "These colors are too similar to scan. Pick a darker code color or a lighter background.",
      });
      return;
    }
    const run = ++runId.current;
    setBusy(true);
    try {
      const { svg, level: usedLevel } = await buildQrSvg({
        content,
        foreground,
        background,
        level,
        size,
        logo: logo?.dataUrl ?? null,
      });
      const png = await svgToPngBlob(svg, size);
      if (run !== runId.current) return;
      setResult({ svg, png, content, type: contentType, size, level: usedLevel });
      if (announce) setStatus({ kind: "success", text: announce });
      else setStatus((current) => (current?.kind === "error" ? null : current));
    } catch (error) {
      if (run !== runId.current) return;
      const tooLong = error instanceof Error && /too big|amount of data/i.test(error.message);
      setStatus({
        kind: "error",
        text: tooLong
          ? "That is too much content for one QR code. Shorten it or lower the error correction."
          : "The QR code could not be created. Please try again.",
      });
    } finally {
      if (run === runId.current) setBusy(false);
    }
  }

  function generate(announce: string) {
    const payload = buildPayload(type, form);
    if (!payload.ok) {
      setFieldError({ field: payload.field, error: payload.error });
      setStatus({ kind: "error", text: payload.error });
      return;
    }
    setFieldError(null);
    void render(payload.content, type, announce);
  }

  // Design changes update an existing code right away; the content only changes on Generate.
  const latest = useRef({ result, render });
  latest.current = { result, render };
  useEffect(() => {
    const current = latest.current.result;
    if (current) void latest.current.render(current.content, current.type, null);
  }, [foreground, background, size, level, logo]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    generate("Your QR code is ready. Scan it to test, then download.");
  }

  function reset() {
    runId.current++;
    setForm(emptyForm);
    setForeground(DEFAULT_FG);
    setBackground(DEFAULT_BG);
    setSize(256);
    setLevel("M");
    setLogo(null);
    setFieldError(null);
    setResult(null);
    setBusy(false);
    setStatus({ kind: "success", text: "The form has been reset." });
    if (logoInput.current) logoInput.current.value = "";
  }

  function onLogoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)) {
      setStatus({ kind: "error", text: "Upload a PNG, JPG, WebP or SVG logo." });
      event.target.value = "";
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setStatus({ kind: "error", text: "The logo is too large. Use an image under 1 MB." });
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogo({ dataUrl: reader.result, name: file.name });
        setStatus({ kind: "success", text: "Logo added. Error correction is set to High so the code stays scannable." });
      }
    };
    reader.onerror = () => setStatus({ kind: "error", text: "The logo could not be read." });
    reader.readAsDataURL(file);
  }

  function removeLogo() {
    setLogo(null);
    if (logoInput.current) logoInput.current.value = "";
  }

  function downloadPng() {
    if (!result) return;
    downloadBlob(result.png, `qr-nova-${result.type}-${result.size}.png`);
    setStatus({ kind: "success", text: "PNG downloaded." });
  }

  function downloadSvg() {
    if (!result) return;
    downloadBlob(new Blob([result.svg], { type: "image/svg+xml;charset=utf-8" }), `qr-nova-${result.type}.svg`);
    setStatus({ kind: "success", text: "SVG downloaded." });
  }

  async function copyContent() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.content);
      setStatus({ kind: "success", text: "QR content copied to the clipboard." });
    } catch {
      const area = document.createElement("textarea");
      area.value = result.content;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand("copy");
      area.remove();
      setStatus(
        copied
          ? { kind: "success", text: "QR content copied to the clipboard." }
          : { kind: "error", text: "Copying is blocked by your browser." },
      );
    }
  }

  const actionClass =
    "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="grid gap-6 rounded-3xl border border-border bg-card p-4 shadow-card sm:p-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8 lg:p-8">
      <form onSubmit={onSubmit} noValidate className="min-w-0">
        <fieldset>
          <legend className="mb-2.5 text-sm font-semibold text-foreground">QR code type</legend>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {types.map((item) => {
              const active = type === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setType(item.id);
                    setFieldError(null);
                    setStatus(null);
                  }}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-xs font-semibold transition-all ${
                    active
                      ? "border-transparent bg-gradient-primary text-primary-foreground shadow-elegant"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  <item.icon className="size-5" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-6 grid gap-4">
          {type === "url" && (
            <Field label="Website URL" error={errorFor("url")} hint="Scanning opens this website.">
              {(props) => (
                <input
                  {...props}
                  type="url"
                  inputMode="url"
                  autoComplete="url"
                  placeholder="https://example.com"
                  className={inputClass}
                  value={form.url}
                  onChange={(e) => set("url", e.target.value)}
                />
              )}
            </Field>
          )}

          {type === "wifi" && (
            <>
              <Field label="Network name (SSID)" error={errorFor("ssid")}>
                {(props) => (
                  <input
                    {...props}
                    type="text"
                    placeholder="My Home Wi-Fi"
                    className={inputClass}
                    value={form.ssid}
                    onChange={(e) => set("ssid", e.target.value)}
                  />
                )}
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Security type">
                  {(props) => (
                    <select
                      {...props}
                      className={inputClass}
                      value={form.security}
                      onChange={(e) => set("security", e.target.value as WifiSecurity)}
                    >
                      <option value="WPA">WPA / WPA2 / WPA3</option>
                      <option value="WEP">WEP</option>
                      <option value="nopass">None</option>
                    </select>
                  )}
                </Field>
                <Field label="Password" error={errorFor("password")}>
                  {(props) => (
                    <input
                      {...props}
                      type="text"
                      autoComplete="off"
                      placeholder={form.security === "nopass" ? "Not needed" : "Wi-Fi password"}
                      disabled={form.security === "nopass"}
                      className={`${inputClass} disabled:bg-muted disabled:text-muted-foreground`}
                      value={form.security === "nopass" ? "" : form.password}
                      onChange={(e) => set("password", e.target.value)}
                    />
                  )}
                </Field>
              </div>
              <label className="flex items-center gap-2.5 text-sm text-foreground">
                <input
                  type="checkbox"
                  className="size-4 rounded accent-primary"
                  checked={form.hidden}
                  onChange={(e) => set("hidden", e.target.checked)}
                />
                This is a hidden network
              </label>
            </>
          )}

          {type === "text" && (
            <Field label="Your text" error={errorFor("text")} hint={`${form.text.length} / 1500 characters`}>
              {(props) => (
                <textarea
                  {...props}
                  rows={4}
                  placeholder="Type any text to turn it into a QR code"
                  className={`${inputClass} h-auto py-3`}
                  value={form.text}
                  onChange={(e) => set("text", e.target.value)}
                />
              )}
            </Field>
          )}

          {type === "email" && (
            <>
              <Field label="Email address" error={errorFor("email")}>
                {(props) => (
                  <input
                    {...props}
                    type="email"
                    autoComplete="email"
                    placeholder="hello@example.com"
                    className={inputClass}
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                  />
                )}
              </Field>
              <Field label="Subject">
                {(props) => (
                  <input
                    {...props}
                    type="text"
                    placeholder="Optional"
                    className={inputClass}
                    value={form.subject}
                    onChange={(e) => set("subject", e.target.value)}
                  />
                )}
              </Field>
              <Field label="Message">
                {(props) => (
                  <textarea
                    {...props}
                    rows={3}
                    placeholder="Optional"
                    className={`${inputClass} h-auto py-3`}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                  />
                )}
              </Field>
            </>
          )}

          {type === "phone" && (
            <Field label="Phone number" error={errorFor("phone")} hint="Scanning opens the phone dialer with this number.">
              {(props) => (
                <input
                  {...props}
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 555 123 4567"
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                />
              )}
            </Field>
          )}

          {type === "contact" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errorFor("name")}>
                {(props) => (
                  <input
                    {...props}
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    className={inputClass}
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                  />
                )}
              </Field>
              <Field label="Phone number" error={errorFor("contactPhone")}>
                {(props) => (
                  <input
                    {...props}
                    type="tel"
                    placeholder="+1 555 123 4567"
                    className={inputClass}
                    value={form.contactPhone}
                    onChange={(e) => set("contactPhone", e.target.value)}
                  />
                )}
              </Field>
              <Field label="Email" error={errorFor("contactEmail")}>
                {(props) => (
                  <input
                    {...props}
                    type="email"
                    placeholder="jane@example.com"
                    className={inputClass}
                    value={form.contactEmail}
                    onChange={(e) => set("contactEmail", e.target.value)}
                  />
                )}
              </Field>
              <Field label="Organization">
                {(props) => (
                  <input
                    {...props}
                    type="text"
                    autoComplete="organization"
                    placeholder="Optional"
                    className={inputClass}
                    value={form.organization}
                    onChange={(e) => set("organization", e.target.value)}
                  />
                )}
              </Field>
            </div>
          )}
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-surface p-4">
          <h3 className="text-sm font-semibold text-foreground">Customize design</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Code color">
              {(props) => (
                <div className="flex h-11 items-center gap-3 rounded-xl border border-input bg-card px-2.5">
                  <input
                    {...props}
                    type="color"
                    className="size-7 shrink-0 cursor-pointer rounded-md border-0 bg-transparent p-0"
                    value={foreground}
                    onChange={(e) => setForeground(e.target.value)}
                  />
                  <span className="font-mono text-sm uppercase text-muted-foreground">{foreground}</span>
                </div>
              )}
            </Field>
            <Field label="Background color">
              {(props) => (
                <div className="flex h-11 items-center gap-3 rounded-xl border border-input bg-card px-2.5">
                  <input
                    {...props}
                    type="color"
                    className="size-7 shrink-0 cursor-pointer rounded-md border-0 bg-transparent p-0"
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                  />
                  <span className="font-mono text-sm uppercase text-muted-foreground">{background}</span>
                </div>
              )}
            </Field>
            <fieldset>
              <legend className="mb-1.5 text-sm font-medium text-foreground">Size</legend>
              <div className="grid h-11 grid-cols-3 gap-1 rounded-xl border border-input bg-card p-1">
                {sizes.map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={size === value}
                    onClick={() => setSize(value)}
                    className={`rounded-lg text-sm font-semibold transition-colors ${
                      size === value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {value}px
                  </button>
                ))}
              </div>
            </fieldset>
            <Field label="Error correction" {...(logo ? { hint: "Set to High while a logo is used." } : {})}>
              {(props) => (
                <select
                  {...props}
                  className={`${inputClass} disabled:bg-muted`}
                  value={logo ? "H" : level}
                  disabled={Boolean(logo)}
                  onChange={(e) => setLevel(e.target.value as ErrorLevel)}
                >
                  {levels.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </div>

          <div className="mt-4">
            <p className="mb-1.5 text-sm font-medium text-foreground">Center logo (optional)</p>
            <input
              ref={logoInput}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              className="sr-only"
              aria-label="Upload center logo"
              onChange={onLogoChange}
            />
            {logo ? (
              <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-input bg-card p-2">
                <img src={logo.dataUrl} alt="" className="size-9 shrink-0 rounded-md object-contain" />
                <span className="truncate text-sm text-foreground">{logo.name}</span>
                <button
                  type="button"
                  onClick={removeLogo}
                  aria-label="Remove logo"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => logoInput.current?.click()}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-input bg-card text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <Upload className="size-4" aria-hidden="true" />
                Upload logo
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-primary px-6 text-base font-semibold text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-70"
          >
            <QrCode className="size-5" aria-hidden="true" />
            Generate QR Code
          </button>
          <button type="button" onClick={reset} className={`${actionClass} h-12`}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Reset
          </button>
        </div>

        <div aria-live="polite" className="mt-3 min-h-6">
          {status && (
            <p
              role={status.kind === "error" ? "alert" : "status"}
              className={`flex items-start gap-2 text-sm font-medium ${
                status.kind === "error" ? "text-destructive" : "text-success"
              }`}
            >
              {status.kind === "error" ? (
                <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              ) : (
                <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              )}
              {status.text}
            </p>
          )}
        </div>
      </form>

      <section aria-label="QR code preview" className="flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-4 sm:p-6">
        <h3 className="text-sm font-semibold text-foreground">Preview</h3>
        <div className="mt-4 flex flex-1 items-center justify-center">
          <div className="flex aspect-square w-full max-w-72 items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-card">
            {result ? (
              <img
                key={result.svg.length + result.content}
                src={svgToDataUrl(result.svg)}
                alt="Your generated QR code"
                width={result.size}
                height={result.size}
                className="size-full animate-pop rounded-lg object-contain"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 px-4 text-center text-muted-foreground">
                <QrCode className="size-14 opacity-40" aria-hidden="true" />
                <p className="text-sm">Your QR code will appear here</p>
              </div>
            )}
          </div>
        </div>
        <p className="mt-4 min-h-5 text-center text-xs text-muted-foreground">
          {result
            ? `${result.size} × ${result.size} px · ${levels.find((item) => item.id === result.level)?.label ?? ""} error correction`
            : "Preview your code before downloading."}
        </p>

        <div className="mt-4 grid gap-2.5 min-[26rem]:grid-cols-2">
          <button type="button" onClick={downloadPng} disabled={!result} className={actionClass}>
            <Download className="size-4" aria-hidden="true" />
            Download PNG
          </button>
          <button type="button" onClick={downloadSvg} disabled={!result} className={actionClass}>
            <Download className="size-4" aria-hidden="true" />
            Download SVG
          </button>
          <button type="button" onClick={() => void copyContent()} disabled={!result} className={actionClass}>
            <Copy className="size-4" aria-hidden="true" />
            Copy content
          </button>
          <button
            type="button"
            onClick={() => generate("QR code regenerated with your latest details.")}
            disabled={!result || busy}
            className={actionClass}
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            Regenerate
          </button>
        </div>
      </section>
    </div>
  );
}
