import { createPageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/page-intro";
import { ContactForm } from "@/components/contact-form";

export const metadata = createPageMetadata("Start a project", "Tell DOFACLE about the digital challenge, workflow, or product you are exploring.", "/contact");

export default function ContactPage() {
  return <main id="main-content">
    <PageIntro eyebrow="Contact / Start a project" title={<>Tell us what you’re<br/><em>trying to change.</em></>} summary="A useful first conversation starts with the challenge—not a perfectly written brief. Share what you know and what you are still figuring out."/>
    <section className="section-wrap contact-layout">
      <div className="contact-aside"><p className="eyebrow">A good starting point</p><h2>What would<br/>you like to<br/><em>make possible?</em></h2><ul className="contact-prompts"><li>The problem you’re trying to solve</li><li>Who needs the solution</li><li>What you’ve tried so far</li><li>Any timing or constraints you already know</li></ul><p className="contact-small">You do not need a complete specification to start a conversation.</p></div>
      <ContactForm />
    </section>
  </main>;
}
