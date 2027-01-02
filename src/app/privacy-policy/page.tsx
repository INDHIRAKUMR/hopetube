import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — draft",
  description: "DOFACLE's privacy policy is being prepared for review.",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="brand-main">
      <section className="brand-page-hero">
        <span className="brand-eyebrow">LEGAL / DRAFT</span>
        <h1>Privacy Policy</h1>
        <p>This page is a publication placeholder. It must be completed and reviewed against DOFACLE&apos;s actual services, data flows, processors and applicable law before launch.</p>
      </section>
      <section className="brand-section">
        <article className="brand-glass-card">
          <span className="brand-eyebrow">NOT FOR PRODUCTION USE</span>
          <h2>Policy content pending review</h2>
          <p>The final policy must explain the information collected, why it is processed, how long it is retained, who receives it, the security measures in place and how individuals can exercise their rights.</p>
          <p>Do not treat this draft as a final privacy notice or legal advice.</p>
        </article>
      </section>
    </main>
  );
}
