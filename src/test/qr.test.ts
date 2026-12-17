import { describe, expect, it } from "vitest";

import { buildPayload, buildQrSvg, contrastRatio, emptyForm, MIN_CONTRAST } from "@/lib/qr";

describe("QR content", () => {
  it("accepts a website address and adds https when missing", () => {
    expect(buildPayload("url", { ...emptyForm, url: "example.com/page" })).toEqual({
      ok: true,
      content: "https://example.com/page",
    });
  });

  it("rejects an invalid website address", () => {
    expect(buildPayload("url", { ...emptyForm, url: "not a url" }).ok).toBe(false);
    expect(buildPayload("url", { ...emptyForm, url: "ftp://example.com" }).ok).toBe(false);
    expect(buildPayload("url", { ...emptyForm, url: "" }).ok).toBe(false);
  });

  it("builds a Wi-Fi code with security, escaping and the hidden flag", () => {
    expect(
      buildPayload("wifi", { ...emptyForm, ssid: "Home;Net", password: "pass:word1", security: "WPA", hidden: true }),
    ).toEqual({ ok: true, content: "WIFI:T:WPA;S:Home\\;Net;P:pass\\:word1;H:true;;" });
    expect(buildPayload("wifi", { ...emptyForm, ssid: "Cafe", security: "nopass" })).toEqual({
      ok: true,
      content: "WIFI:T:nopass;S:Cafe;;",
    });
    expect(buildPayload("wifi", { ...emptyForm, ssid: "Old", password: "abcde", security: "WEP" })).toEqual({
      ok: true,
      content: "WIFI:T:WEP;S:Old;P:abcde;;",
    });
  });

  it("requires a Wi-Fi name, and a password on secured networks", () => {
    expect(buildPayload("wifi", { ...emptyForm, password: "12345678" }).ok).toBe(false);
    expect(buildPayload("wifi", { ...emptyForm, ssid: "Home" }).ok).toBe(false);
  });

  it("keeps custom text as written", () => {
    expect(buildPayload("text", { ...emptyForm, text: "Hello world" })).toEqual({ ok: true, content: "Hello world" });
    expect(buildPayload("text", { ...emptyForm, text: "   " }).ok).toBe(false);
  });

  it("builds an email code with subject and message", () => {
    expect(
      buildPayload("email", { ...emptyForm, email: "hi@example.com", subject: "Hello there", message: "A & B" }),
    ).toEqual({ ok: true, content: "mailto:hi@example.com?subject=Hello%20there&body=A%20%26%20B" });
    expect(buildPayload("email", { ...emptyForm, email: "nope" }).ok).toBe(false);
  });

  it("builds a phone code that opens the dialer", () => {
    expect(buildPayload("phone", { ...emptyForm, phone: "+1 (555) 123-4567" })).toEqual({
      ok: true,
      content: "tel:+15551234567",
    });
    expect(buildPayload("phone", { ...emptyForm, phone: "call me" }).ok).toBe(false);
  });

  it("builds a vCard contact", () => {
    const result = buildPayload("contact", {
      ...emptyForm,
      name: "Ada Lovelace",
      contactPhone: "+44 20 7946 0000",
      contactEmail: "ada@example.com",
      organization: "Analytical Engines",
    });
    expect(result).toEqual({
      ok: true,
      content: [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "N:Lovelace;Ada;;;",
        "FN:Ada Lovelace",
        "ORG:Analytical Engines",
        "TEL;TYPE=CELL:+442079460000",
        "EMAIL:ada@example.com",
        "END:VCARD",
      ].join("\n"),
    });
    expect(buildPayload("contact", { ...emptyForm, name: "Ada" }).ok).toBe(false);
  });
});

describe("QR readability", () => {
  it("flags colors that are too close to scan", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 0);
    expect(contrastRatio("#eeeeee", "#ffffff")).toBeLessThan(MIN_CONTRAST);
  });

  it("uses the strongest error correction when a logo covers the code", async () => {
    const plain = await buildQrSvg({
      content: "https://example.com",
      foreground: "#000000",
      background: "#ffffff",
      level: "L",
      size: 256,
    });
    expect(plain.level).toBe("L");
    expect(plain.svg).toContain('width="256"');
    const withLogo = await buildQrSvg({
      content: "https://example.com",
      foreground: "#000000",
      background: "#ffffff",
      level: "L",
      size: 256,
      logo: "data:image/png;base64,AAAA",
    });
    expect(withLogo.level).toBe("H");
    expect(withLogo.svg).toContain("<image");
  });
});
