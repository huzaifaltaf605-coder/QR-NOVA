import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock3 } from "lucide-react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const title = "QR Code Generator: How to Create Free QR Codes Online | QR NOVA";
const description =
  "Learn what a QR code generator does, explore website, Wi-Fi, text and contact codes, then create and download a free QR code online with QR NOVA.";
const siteOrigin = import.meta.env.VITE_SITE_URL?.replace(/\/+$/, "") ?? "";
const canonicalUrl = `${siteOrigin}/blog`;
const featuredImage = `${siteOrigin}/images/qr-code-generator-guide.svg`;
const homeUrl = `${siteOrigin}/`;
const logoUrl = `${siteOrigin}/favicon.svg`;
const publishedAt = "2026-12-13T00:00:00+05:00";

const sections = [
  ["what-is-a-qr-code", "What is a QR code?"],
  ["how-generators-work", "How a QR code generator works"],
  ["benefits-and-uses", "Benefits and common uses"],
  ["types-of-qr-codes", "Types of QR codes you can make"],
  ["create-a-qr-code", "How to create a QR code online"],
  ["download-formats", "Download PNG or SVG"],
  ["safe-scannable-code", "Make a code easy and safe to scan"],
  ["faqs", "Frequently asked questions"],
];

const faqs = [
  {
    question: "How can I create a QR code online for free?",
    answer:
      "Choose what the code should open, enter its details in the QR NOVA generator, customize the colors if you like, and select Generate. You can then download the result without creating an account.",
  },
  {
    question: "Can I make a QR code for Wi-Fi?",
    answer:
      "Yes. Choose the Wi-Fi type, enter the network name and security details, then generate the code. A compatible phone can scan it to join without typing the password.",
  },
  {
    question: "Should I download a QR code as PNG or SVG?",
    answer:
      "PNG is convenient for screens and everyday documents. SVG is a vector format that can be enlarged for print without becoming pixelated, when the app or printer supports it.",
  },
  {
    question: "Do static QR codes expire?",
    answer:
      "A static QR code stores its content in the pattern, so the code itself does not expire. A website QR still depends on the destination website staying available, and a Wi-Fi code works only while the network details remain valid.",
  },
  {
    question: "Do I need an account to generate a QR code?",
    answer:
      "QR NOVA lets you create a QR code without registration. The code is generated in your browser, and you can save the finished image to your device.",
  },
];

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: featuredImage },
      { property: "og:image:alt", content: "Illustrated QR NOVA QR code generator with website, Wi-Fi, text and contact options" },
      { property: "article:published_time", content: publishedAt },
      { property: "article:author", content: "QR NOVA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: featuredImage },
      { name: "twitter:image:alt", content: "Illustrated QR NOVA QR code generator" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: title,
              description,
              image: [featuredImage],
              datePublished: publishedAt,
              dateModified: publishedAt,
              author: { "@type": "Organization", name: "QR NOVA", url: homeUrl },
              publisher: {
                "@type": "Organization",
                name: "QR NOVA",
                logo: { "@type": "ImageObject", url: logoUrl },
              },
              mainEntityOfPage: canonicalUrl,
              articleSection: "QR code guides",
              inLanguage: "en",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
                { "@type": "ListItem", position: 2, name: "Blog", item: canonicalUrl },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <div className="blog-page min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="blog-hero px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <ol className="flex items-center gap-2">
                <li><Link to="/" className="transition-colors hover:text-primary">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-medium text-foreground">Blog</li>
              </ol>
            </nav>
            <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <div>
                <p className="inline-flex rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground">
                  QR NOVA guide
                </p>
                <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
                  QR Code Generator: How to Create Free QR Codes Online
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  A practical beginner’s guide to QR codes, the information they can hold, and how to make a clean,
                  scannable code for links, Wi-Fi, text and more.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  <time dateTime={publishedAt}>December 13, 2026</time>
                  <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" aria-hidden="true" /> 7 minute read</span>
                </div>
              </div>
              <figure className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
                <img
                  src="/images/qr-code-generator-guide.svg"
                  alt="QR code generator diagram showing a code connected to website, Wi-Fi, text, email and contact uses"
                  width="1200"
                  height="720"
                  fetchPriority="high"
                  className="aspect-[5/3] w-full object-cover"
                />
              </figure>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-14">
          <article className="order-last min-w-0 lg:order-first">
            <div className="prose-qr">
              <p className="lead">
                A <strong>QR Code Generator</strong> turns a link or a small piece of information into a square code
                that a phone camera can read. With QR NOVA, you can create a code for a website, Wi-Fi network,
                plain text, email address, phone number or contact card, then save it as an image for sharing or print.
                This guide explains how the process works and how to make a code that is useful and easy to scan.
              </p>

              <h2 id="what-is-a-qr-code">What is a QR code?</h2>
              <p>
                A QR code (short for Quick Response code) is a two-dimensional barcode. Its dark and light modules
                encode data in both directions, so it can hold more information than a traditional line barcode in a
                compact square. A smartphone camera or scanning app reads the pattern and offers an action, such as
                opening a web page or joining a wireless network.
              </p>
              <p>
                The pattern is only a way to carry information. A static website QR code contains the address itself;
                it does not automatically track scans or change where it points. The destination still needs to be
                valid and available.
              </p>

              <h2 id="how-generators-work">How a QR code generator works</h2>
              <p>
                A QR code generator first formats your information into a standard payload. It then encodes that
                payload into a grid, adds error-correction data so the code can survive minor damage, and renders the
                result as an image. The scanner decodes the grid and presents the information or action to the person
                scanning it.
              </p>
              <p>
                QR NOVA creates the code in your browser. You choose the type, enter only the relevant details, preview
                the result and download it. This QR Code Generator Online works in your browser, and no account is
                needed to generate a code.
              </p>

              <h2 id="benefits-and-uses">Benefits and common uses of QR codes</h2>
              <p>
                A QR code can make a printed or displayed message immediately useful. People can scan instead of typing
                a long address, copying contact details or asking for a Wi-Fi password. Codes are inexpensive to share
                across packaging, classroom handouts, business cards, signs and event materials.
              </p>
              <ul>
                <li>Share a website, menu, product guide or registration page.</li>
                <li>Let visitors join a guest Wi-Fi network with fewer steps.</li>
                <li>Put contact information or a phone action on a printed card.</li>
                <li>Make a text note or email draft available from a poster or label.</li>
              </ul>

              <figure className="article-figure">
                <img
                  src="/images/wifi-qr-code-generator.svg"
                  alt="Phone scanning a Wi-Fi QR code to connect to a guest wireless network"
                  width="1000"
                  height="560"
                  loading="lazy"
                  className="aspect-[25/14] w-full rounded-2xl border border-border bg-card object-cover"
                />
                <figcaption>A Wi-Fi QR code can share network details without making guests type them.</figcaption>
              </figure>

              <h2 id="types-of-qr-codes">Types of QR codes you can make</h2>
              <p>
                Pick the code type that matches what you want someone to do. Using the right format helps a scanner
                understand the information as an action rather than as a block of text.
              </p>
              <h3>Website QR code</h3>
              <p>
                A website QR code stores a web address. It is useful on flyers, product packaging, signs and menus when
                you want to send someone to a specific page. Check that the address is correct and uses HTTPS before
                printing.
              </p>
              <h3>Wi-Fi QR code</h3>
              <p>
                A WiFi QR Code Generator formats the network name, security type and (for secured networks) password.
                A compatible phone can scan it and ask whether to join. Treat a printed Wi-Fi code like a shared
                password: place it where only intended guests can access it.
              </p>
              <h3>Text, email and phone QR codes</h3>
              <p>
                Text to QR Code is handy for short instructions, a coupon phrase or a reference note. Email codes can
                open a draft message with an address and optional subject. Phone codes use a dial action, allowing a
                scanner to call the number after confirming it.
              </p>
              <h3>Contact QR code</h3>
              <p>
                A contact code stores a vCard with details such as a person’s name, phone and email. It can make a
                business card quicker to save, but always check which details you are sharing before distributing it.
              </p>

              <h2 id="create-a-qr-code">How to create a QR code online</h2>
              <ol>
                <li><strong>Choose a type.</strong> Select website, Wi-Fi, text, email, phone or contact.</li>
                <li><strong>Enter the details.</strong> Add the address or information the code should contain. Check spelling and network details.</li>
                <li><strong>Customize the design.</strong> Set foreground and background colors, and add a logo if you need one. Keep strong contrast.</li>
                <li><strong>Generate and preview.</strong> Scan the preview with a phone to confirm it opens the intended action.</li>
                <li><strong>Download and test the saved file.</strong> Open the downloaded image, scan it at the size and distance people will use, then share or print it.</li>
              </ol>
              <p>
                To <strong>create QR code online for free</strong>, you can use the QR NOVA homepage. It works as a
                website QR code generator and supports common personal and business use cases without registration.
              </p>

              <figure className="article-figure">
                <img
                  src="/images/qr-code-applications.svg"
                  alt="Examples of QR code applications on a product label, business card and event poster"
                  width="1000"
                  height="560"
                  loading="lazy"
                  className="aspect-[25/14] w-full rounded-2xl border border-border bg-card object-cover"
                />
                <figcaption>Test the saved code in the same context where people will scan it.</figcaption>
              </figure>

              <h2 id="download-formats">Download a QR code as PNG or SVG</h2>
              <p>
                Choose a file type based on where the code will appear. A <strong>QR Code Generator PNG</strong> file
                is a raster image made from pixels. PNG is widely supported and convenient for websites, documents and
                many print workflows. Use a sufficiently large export so the small modules remain crisp.
              </p>
              <p>
                A <strong>QR Code Generator SVG</strong> file is vector artwork. It can scale up for posters or other
                large print without becoming blocky, and it is often useful in design software. Confirm that the print
                shop or application accepts SVG, and keep a clean margin around the code in either format.
              </p>

              <h2 id="safe-scannable-code">Make a code easy and safe to scan</h2>
              <ul>
                <li>Keep a clear border around the code so scanning apps can find its edges.</li>
                <li>Use strong contrast between the foreground and background; avoid busy patterns underneath it.</li>
                <li>Do not shrink a code so much that its modules blur together at the final viewing distance.</li>
                <li>Test the downloaded file on more than one phone before printing a large batch.</li>
                <li>Use a destination you control, and explain what the scan will open near the printed code.</li>
              </ul>
              <p>
                A QR code is a convenient shortcut, but scanners should still be able to see the destination before
                opening it. For public materials, label the code with a short description such as “View the menu.”
              </p>

              <h2 id="faqs">Frequently asked questions</h2>
              {faqs.map((faq) => (
                <section key={faq.question} className="faq-answer">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </section>
              ))}

              <h2>Start making your QR code</h2>
              <p>
                A useful QR code begins with a clear purpose, accurate content and a quick scan test. When you are
                ready, visit the <Link to="/" className="article-inline-link">QR Code Generator</Link> to make a free
                code for a website, Wi-Fi network, text, email, phone number or contact card. Customize it, scan it,
                and download the format that fits your project.
              </p>
            </div>

            <div className="blog-cta mt-10 rounded-3xl p-6 shadow-elegant sm:p-8">
              <h2 className="text-2xl font-extrabold tracking-tight">Create a QR code in your browser</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base">
                Make a free QR code, customize its appearance and save a PNG or SVG for your next project.
              </p>
              <Link
                to="/"
                hash="generator"
                className="blog-cta-link mt-5 inline-flex items-center gap-2 rounded-full bg-card px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              >
                Try the free QR Code Generator <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <aside className="order-first lg:sticky lg:top-24 lg:order-last lg:self-start">
            <nav aria-label="On this page" className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <h2 className="text-sm font-bold text-foreground">On this page</h2>
              <ol className="mt-4 grid gap-3 text-sm text-muted-foreground">
                {sections.map(([id, label]) => (
                  <li key={id}><a href={`#${id}`} className="transition-colors hover:text-primary">{label}</a></li>
                ))}
              </ol>
            </nav>
            <Link
              to="/"
              className="mt-4 flex items-center justify-between rounded-2xl border border-border bg-card p-5 text-sm font-semibold text-foreground shadow-card transition-colors hover:border-primary/30 hover:text-primary"
            >
              Back to QR NOVA home <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
