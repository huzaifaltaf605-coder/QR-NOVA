import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  Download,
  Layers,
  ListChecks,
  Palette,
  PencilLine,
  ShieldCheck,
  Smartphone,
  UserX,
  Zap,
} from "lucide-react";

import { QrGenerator } from "@/components/qr-generator";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const title = "Free QR Code Generator Online – QR NOVA";
const description =
  "Create QR codes online for free. Website, WiFi, text, email, phone and contact QR code maker with custom colors and PNG or SVG downloads. No registration.";

const features = [
  { icon: BadgeCheck, title: "Free QR Code Generation", text: "Create as many QR codes as you need at no cost." },
  { icon: UserX, title: "No Registration", text: "Start right away. No account or email address needed." },
  { icon: Zap, title: "Instant QR Generation", text: "Your code appears the moment you press Generate." },
  { icon: Layers, title: "Multiple QR Types", text: "Website, Wi-Fi, text, email, phone and contact codes." },
  { icon: Palette, title: "Custom Colors", text: "Match your brand with your own colors and a center logo." },
  { icon: Download, title: "High-Resolution Downloads", text: "Download crisp PNG files or a scalable SVG for print." },
  { icon: ShieldCheck, title: "Privacy-Friendly Processing", text: "Codes are made in your browser. Nothing you type is stored." },
  { icon: Smartphone, title: "Mobile-Friendly Design", text: "Works smoothly on phones, tablets and desktops." },
];

const steps = [
  { icon: ListChecks, title: "Choose your QR code type", text: "Pick website, Wi-Fi, text, email, phone or contact." },
  { icon: PencilLine, title: "Enter your information and customize the design", text: "Fill in the details, then set colors, size and an optional logo." },
  { icon: Download, title: "Generate and download your QR code", text: "Preview the code, scan it to test, and save it as PNG or SVG." },
];

const faqs = [
  {
    q: "What is a QR code?",
    a: "A QR code is a square barcode that a phone camera can read. It can hold a website link, Wi-Fi details, text, an email, a phone number or a contact card.",
  },
  {
    q: "How do I create a QR code?",
    a: "Choose a QR code type, enter your information, and press Generate QR Code. Your code appears instantly and is ready to download.",
  },
  {
    q: "Are QR codes free?",
    a: "Yes. QR NOVA is a free QR code maker. There is no charge and no limit on how many codes you create.",
  },
  {
    q: "Can I create a Wi-Fi QR code?",
    a: "Yes. Select Wi-Fi, enter the network name, password and security type, and generate the code. Guests can scan it to join your network without typing the password.",
  },
  {
    q: "Do QR codes expire?",
    a: "No. Codes made with QR NOVA hold your information directly, so they keep working for as long as that information stays valid, for example while the website is online.",
  },
  {
    q: "Can I download QR codes?",
    a: "Yes. Download your QR code as a PNG in 128, 256 or 512 pixels, or as an SVG that stays sharp at any print size.",
  },
  {
    q: "Is my information stored?",
    a: "No. Your QR code is created inside your browser. What you type is not sent to us and is not saved.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "free QR code generator, online QR code generator, WiFi QR code generator, website QR code generator, create QR code online, free QR code maker, text to QR code",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              name: "QR NOVA",
              applicationCategory: "UtilitiesApplication",
              operatingSystem: "Any",
              description,
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section id="home" className="scroll-mt-16 bg-gradient-soft">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
            <div className="mx-auto max-w-3xl animate-rise text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-accent-foreground shadow-xs">
                <Zap className="size-3.5" aria-hidden="true" />
                Free online QR code generator
              </p>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Create Your QR Code <span className="text-gradient">in Seconds</span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Generate free, high-quality QR codes for websites, Wi-Fi networks, contact information and more.
                No registration required.
              </p>
            </div>

            <div id="generator" className="mt-10 scroll-mt-20 animate-rise sm:mt-14">
              <h2 className="sr-only">QR code generator</h2>
              <QrGenerator />
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Everything you need in a free QR code maker
              </h2>
              <p className="mt-4 text-muted-foreground">
                Create QR codes online for links, Wi-Fi, text and contacts, with the design options of a paid tool.
              </p>
            </div>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <li
                  key={feature.title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-card transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <feature.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-16 border-y border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">How it works</h2>
              <p className="mt-4 text-muted-foreground">From text to QR code in three simple steps.</p>
            </div>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-border bg-background p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-11 items-center justify-center rounded-full bg-gradient-primary text-base font-bold text-primary-foreground shadow-elegant">
                      {index + 1}
                    </span>
                    <step.icon className="size-5 text-accent-foreground" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-muted-foreground">Quick answers about creating QR codes online.</p>
            </div>
            <Accordion type="single" collapsible className="mt-10 grid gap-3">
              {faqs.map((item, index) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${index}`}
                  className="rounded-2xl border border-border bg-card px-5 shadow-card"
                >
                  <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-primary px-6 py-12 text-center shadow-elegant sm:py-16">
            <h2 className="text-2xl font-extrabold tracking-tight text-primary-foreground sm:text-3xl">
              Ready to create your QR code?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">
              It is free, instant and private. No registration required.
            </p>
            <Link
              to="/"
              hash="generator"
              className="mt-7 inline-flex h-12 items-center rounded-full bg-card px-7 text-base font-semibold text-primary transition-transform hover:-translate-y-0.5"
            >
              Create a QR code now
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
