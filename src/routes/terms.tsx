import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/legal-page";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions – QR NOVA" },
      { name: "description", content: "The terms for using QR NOVA, the free online QR code generator." },
      { property: "og:title", content: "Terms and Conditions – QR NOVA" },
      { property: "og:description", content: "The terms for using QR NOVA, the free online QR code generator." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" updated="December 2026">
      <section>
        <h2>Using QR NOVA</h2>
        <p>
          QR NOVA is a free tool for creating QR codes. You may use the codes you create for personal and
          commercial purposes.
        </p>
      </section>
      <section>
        <h2>Your responsibility</h2>
        <p>
          You are responsible for the content you put into a QR code. Do not use QR NOVA to share unlawful,
          harmful or misleading content. Always test a QR code by scanning it before you print or share it.
        </p>
      </section>
      <section>
        <h2>No warranty</h2>
        <p>
          QR NOVA is provided as it is, without guarantees. We are not liable for losses that result from using
          the QR codes you create.
        </p>
      </section>
      <section>
        <h2>Changes to these terms</h2>
        <p>If these terms change, the updated version will be published on this page.</p>
      </section>
    </LegalPage>
  );
}
