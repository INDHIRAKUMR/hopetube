import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Privacy notice — draft", robots: { index: false, follow: false } };

export default function PrivacyPage() {
  return <main id="main-content"><PageIntro eyebrow="Legal / Draft" title={<>Privacy, handled<br/><em>with care.</em></>} summary="This is a publication placeholder, not a final privacy notice. It must be reviewed and completed against the actual services, data flows, processors, and applicable law before launch."/><section className="section-wrap legal-draft"><p className="draft-banner">DRAFT — NOT FOR PRODUCTION USE</p><h2>What must be documented</h2><ul><li>Identity and contact details of the data controller.</li><li>Categories of personal information collected and the source.</li><li>Purpose and applicable legal basis for each processing activity.</li><li>Hosting, database, analytics, email, and other processors or recipients.</li><li>Retention periods, security controls, and cross-border transfers where applicable.</li><li>How individuals can exercise applicable rights or raise a concern.</li><li>Cookies, analytics, consent controls, and contact details for privacy enquiries.</li></ul><p>No lead form is currently connected, and no analytics provider is configured in this repository. The final notice must reflect the deployed implementation, not this draft.</p></section></main>;
}
