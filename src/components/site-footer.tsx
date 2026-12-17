import { Link } from "@tanstack/react-router";

import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            QR NOVA is a free online QR code generator. Create QR codes for websites, Wi-Fi networks, text,
            email, phone numbers and contacts, right in your browser.
          </p>
        </div>
        <nav aria-label="Quick links">
          <h2 className="text-sm font-semibold text-foreground">Quick links</h2>
          <ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
            <li><Link to="/" hash="home" className="hover:text-primary">Home</Link></li>
            <li><Link to="/" hash="generator" className="hover:text-primary">QR Generator</Link></li>
            <li><Link to="/" hash="features" className="hover:text-primary">Features</Link></li>
            <li><Link to="/" hash="how-it-works" className="hover:text-primary">How it works</Link></li>
            <li><Link to="/" hash="faq" className="hover:text-primary">FAQ</Link></li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="text-sm font-semibold text-foreground">Legal</h2>
          <ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
            <li><Link to="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-primary">Terms and Conditions</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} QR NOVA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
