import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Start a project", description: "Tell DOFACLE about the digital challenge, workflow, or product you are exploring." };

export default function ContactPage() {
  return <main id="main-content"><PageIntro eyebrow="Contact / Start a project" title={<>Tell us what you're<br/><em>trying to change.</em></>} summary="A useful first conversation starts with the challenge—not a perfectly written brief. Share what you know and what you are still figuring out."/>
    <section className="section-wrap contact-layout"><div className="contact-aside"><p className="eyebrow">A good starting point</p><h2>What would<br/>you like to<br/><em>make possible?</em></h2><ul className="contact-prompts"><li>The problem you're trying to solve</li><li>Who needs the solution</li><li>What you've tried so far</li><li>Any timing or constraints you already know</li></ul><p className="contact-small">You do not need a complete specification to start a conversation.</p></div>
      <div className="contact-panel"><span className="contact-panel-mark">D/</span><p className="eyebrow">Project enquiries</p><h2>Let's start with<br/>a conversation.</h2><p>The secure enquiry form is not connected yet. To avoid collecting personal information without a configured and tested storage workflow, this prototype does not submit or retain form data.</p><p>Before launch, the company must confirm its monitored public email address and configure the secure lead-management service.</p><Link className="button button-dark" href="mailto:hello@dofacle.com?subject=DOFACLE%20project%20enquiry">Prepare an email enquiry <span aria-hidden="true">↗</span></Link><p className="contact-small">Current email address is a placeholder and must be verified before publication.</p></div>
    </section>
    <section className="contact-bottom"><div className="section-wrap"><p className="eyebrow">Still shaping the idea?</p><h2>That's a perfectly<br/><em>good place to start.</em></h2><Link className="text-link" href="/solutions">Explore the capabilities <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}
