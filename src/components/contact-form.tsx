"use client";

import Link from "next/link";

import { FormEvent, useState } from "react";

const initial = { name:"", email:"", phone:"", organisation:"", website:"", serviceInterest:"", challengeDescription:"", scope:"", timeline:"", budgetRange:"", contactConsent:false };

export function ContactForm() {
  const [values,setValues] = useState(initial);
  const [status,setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [message,setMessage] = useState("");
  const update = <K extends keyof typeof initial,>(key: K, value: (typeof initial)[K]) => setValues((current)=>({...current,[key]:value}));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending"); setMessage("");
    try {
      const response = await fetch("/api/leads", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...values,sourcePage:"/contact",websiteField:(event.currentTarget.elements.namedItem("websiteField") as HTMLInputElement)?.value ?? ""}),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your enquiry could not be sent.");
      setStatus("success");
      setMessage("Your enquiry has been received. Thank you for sharing the context.");
      setValues(initial);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return <form className="lead-form" onSubmit={submit}>
    <div className="form-heading"><p className="eyebrow">Project enquiry</p><h2>A little context<br/>goes a long way.</h2><p>Required fields are marked. Everything else is optional.</p></div>
    <div className="form-grid">
      <label>Name <span>*</span><input autoComplete="name" required minLength={2} maxLength={100} value={values.name} onChange={(e)=>update("name",e.target.value)} /></label>
      <label>Email <span>*</span><input type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={(e)=>update("email",e.target.value)} /></label>
      <label>Company / organisation <small>Optional</small><input autoComplete="organization" maxLength={160} value={values.organisation} onChange={(e)=>update("organisation",e.target.value)} /></label>
      <label>Website <small>Optional</small><input type="url" placeholder="https://" maxLength={300} value={values.website} onChange={(e)=>update("website",e.target.value)} /></label>
      <label>Phone <small>Optional</small><input type="tel" autoComplete="tel" maxLength={30} required={values.contactConsent} value={values.phone} onChange={(e)=>update("phone",e.target.value)} /></label>
      <label>What can we help with? <span>*</span><select required value={values.serviceInterest} onChange={(e)=>update("serviceInterest",e.target.value)}><option value="">Choose an area</option><option>Custom web engineering</option><option>AI & workflow automation</option><option>SEO & digital growth</option><option>Data & business systems</option><option>Technology strategy</option><option>Not sure yet</option></select></label>
      <label className="form-full">What are you trying to change or achieve? <span>*</span><textarea required minLength={20} maxLength={5000} rows={5} value={values.challengeDescription} onChange={(e)=>update("challengeDescription",e.target.value)} placeholder="A little about the challenge, who it affects, and what a better outcome would look like..." /></label>
      <label>Scope <small>Optional</small><select value={values.scope} onChange={(e)=>update("scope",e.target.value)}><option value="">Not decided</option><option>Small improvement</option><option>New website or experience</option><option>New application or system</option><option>Automation / integration</option><option>Discovery / advice</option><option>Ongoing support</option></select></label>
      <label>Timeline <small>Optional</small><select value={values.timeline} onChange={(e)=>update("timeline",e.target.value)}><option value="">Flexible / not sure</option><option>As soon as practical</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>6+ months</option></select></label>
      <label className="form-full">Budget range <small>Optional</small><select value={values.budgetRange} onChange={(e)=>update("budgetRange",e.target.value)}><option value="">Prefer not to say / not sure</option><option>Under ₹50,000</option><option>₹50,000–₹2 lakh</option><option>₹2–₹5 lakh</option><option>₹5–₹10 lakh</option><option>₹10 lakh+</option><option>To be discussed</option></select></label>
    </div>
    <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="websiteField" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="consent-row"><input type="checkbox" checked={values.contactConsent} onChange={(e)=>update("contactConsent",e.target.checked)} /><span>I agree that DOFACLE may contact me by phone or WhatsApp about this specific enquiry. This is optional and is not marketing consent.</span></label>
    <p className="form-privacy">Please do not include passwords, payment details, or sensitive personal information. See our <Link href="/privacy">privacy notice</Link>.</p>
    <button className="button button-dark form-submit" type="submit" disabled={status==="sending"}>{status==="sending"?"Sending…":"Send project enquiry"} <span aria-hidden="true">↗</span></button>
    <p className={status==="error"?"form-status is-error":"form-status"} role="status" aria-live="polite">{message}</p>
  </form>;
}
