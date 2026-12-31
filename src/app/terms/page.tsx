import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Terms — draft", robots: { index: false, follow: false } };

export default function TermsPage() {
  return <main id="main-content"><PageIntro eyebrow="Legal / Draft" title={<>Clear terms.<br/><em>Honest expectations.</em></>} summary="This is a legal-content placeholder only. It is not a final contract or legal advice and must be reviewed for the actual business and jurisdiction before publication."/><section className="section-wrap legal-draft"><p className="draft-banner">DRAFT — NOT FOR PRODUCTION USE</p><h2>Topics requiring approval</h2><ul><li>Correct legal entity and contact details.</li><li>Permitted use of the website and its materials.</li><li>Intellectual property ownership and licensing.</li><li>Accuracy, availability, and third-party service disclaimers.</li><li>Limitations of liability and any applicable exclusions.</li><li>Governing law and dispute-resolution details, confirmed by counsel.</li><li>Effective date and a process for publishing updates.</li></ul><p>Project-specific scope, fees, deliverables, support, and acceptance terms should be agreed separately in a written statement of work.</p></section></main>;
}
