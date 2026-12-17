import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/legal-page";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy – QR NOVA" },
      { name: "description", content: "How QR NOVA handles your information: QR codes are created in your browser and nothing you type is stored." },
      { property: "og:title", content: "Privacy Policy – QR NOVA" },
      { property: "og:description", content: "QR codes are created in your browser and nothing you type is stored." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <section>
        <h2>Your QR content stays with you</h2>
        <p>
          QR NOVA creates every QR code inside your own browser. The website addresses, Wi-Fi passwords, text,
          emails, phone numbers and contact details you type are never sent to us and are never stored.
        </p>
      </section>
      <section>
        <h2>No account, no sign-up</h2>
        <p>You can use QR NOVA without registering, and we do not ask for your name or email address.</p>
      </section>
      <section>
        <h2>Logos you upload</h2>
        <p>
          A logo you add to a QR code is read by your browser only to draw it on the code. It is not uploaded
          anywhere.
        </p>
      </section>
      <section>
        <h2>Changes to this policy</h2>
        <p>If this policy changes, the updated version will be published on this page.</p>
      </section>
    </LegalPage>
  );
}
