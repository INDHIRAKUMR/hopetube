"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type ContentItem = { id:string; content_type:string; title:string; slug:string; status:string; updated_at:string };
type LeadItem = { id:string; name:string; email:string; phone:string|null; organisation:string|null; service_interest:string; status:string; created_at:string };

export function AdminConsole({ content, leads, role }: { content:ContentItem[]; leads:LeadItem[]; role:string }) {
  const router=useRouter();
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [title,setTitle]=useState("");
  const [slug,setSlug]=useState("");
  const [contentType,setContentType]=useState("page");
  const [summary,setSummary]=useState("");
  const [body,setBody]=useState(JSON.stringify({sections:[]},null,2));
  const [leadStatuses,setLeadStatuses]=useState<Record<string,string>>({});

  async function createContent(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const parsedBody=JSON.parse(body) as Record<string,unknown>;
      const response=await fetch("/api/admin/content",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contentType,title,slug,summary,body:parsedBody,status:"draft"})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Could not create content.");
      setMessage("Draft created."); setTitle(""); setSlug(""); setSummary(""); router.refresh();
    } catch(error) { setMessage(error instanceof Error?error.message:"Could not create content."); }
    finally { setBusy(false); }
  }

  async function updateContent(item:ContentItem,status:string) {
    setMessage("");
    try {
      const response=await fetch("/api/admin/content/"+item.id,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Update failed.");
      setMessage(item.title+" updated."); router.refresh();
    } catch(error) { setMessage(error instanceof Error?error.message:"Update failed."); }
  }

  async function updateLead(lead:LeadItem) {
    const status=leadStatuses[lead.id]||lead.status;
    const response=await fetch("/api/admin/leads/"+lead.id,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});
    const data=await response.json();
    if(!response.ok){setMessage(data.error||"Lead update failed.");return;}
    setMessage("Lead status updated."); router.refresh();
  }

  async function signOut() {
    await fetch("/api/admin/logout",{method:"POST"});
    router.replace("/admin/login"); router.refresh();
  }

  return <div className="admin-console">
    <div className="admin-topline"><div><p className="eyebrow">Workspace / {role}</p><h1>Content & enquiries</h1></div><button className="button button-outline-admin" type="button" onClick={signOut}>Sign out</button></div>
    <p className="admin-message" role="status" aria-live="polite">{message}</p>
    {role==="owner"||role==="editor"?<section className="admin-section">
      <div className="admin-section-heading"><div><p className="eyebrow">Content management</p><h2>Create a draft</h2></div><span>Drafts are not public until published.</span></div>
      <form className="admin-content-form" onSubmit={createContent}>
        <label>Content type<select value={contentType} onChange={(e)=>setContentType(e.target.value)}><option value="page">Page</option><option value="service">Service</option><option value="work">Work</option><option value="faq">FAQ</option><option value="insight">Insight</option></select></label>
        <label>Title<input required minLength={2} value={title} onChange={(e)=>setTitle(e.target.value)} /></label>
        <label>Slug<input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={slug} onChange={(e)=>setSlug(e.target.value)} /></label>
        <label>Summary<input value={summary} onChange={(e)=>setSummary(e.target.value)} /></label>
        <label className="admin-body-field">Body JSON<textarea rows={5} value={body} onChange={(e)=>setBody(e.target.value)} /></label>
        <button className="button button-dark" type="submit" disabled={busy}>{busy?"Saving…":"Save draft"} <span aria-hidden="true">↗</span></button>
      </form>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Content</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead><tbody>{content.map((item)=><tr key={item.id}><td><strong>{item.title}</strong><small>/{item.slug}</small></td><td>{item.content_type}</td><td>{item.status}</td><td className="admin-actions">{item.status!=="published"&&role==="owner"?<button type="button" onClick={()=>updateContent(item,"published")}>Publish</button>:null}{item.status==="published"&&role==="owner"?<button type="button" onClick={()=>updateContent(item,"draft")}>Unpublish</button>:null}</td></tr>)}{content.length===0?<tr><td colSpan={4}>No content entries yet.</td></tr>:null}</tbody></table></div>
    </section>:null}
    {role==="owner"||role==="lead_manager"?<section className="admin-section">
      <div className="admin-section-heading"><div><p className="eyebrow">Lead management</p><h2>Recent enquiries</h2></div><span>Private customer information — handle carefully.</span></div>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Enquiry</th><th>Interest</th><th>Status</th><th>Update</th></tr></thead><tbody>{leads.map((lead)=><tr key={lead.id}><td><strong>{lead.name}</strong><small>{lead.email}{lead.phone?" · "+lead.phone:""}</small></td><td>{lead.service_interest}</td><td>{lead.status}</td><td className="admin-actions"><select aria-label={"Status for "+lead.name} value={leadStatuses[lead.id]||lead.status} onChange={(e)=>setLeadStatuses((old)=>({...old,[lead.id]:e.target.value}))}><option value="new">New</option><option value="reviewing">Reviewing</option><option value="qualified">Qualified</option><option value="in_progress">In progress</option><option value="closed">Closed</option><option value="spam">Spam</option></select><button type="button" onClick={()=>updateLead(lead)}>Save</button></td></tr>)}{leads.length===0?<tr><td colSpan={4}>No enquiries yet.</td></tr>:null}</tbody></table></div>
    </section>:null}
    <p className="admin-footnote">Sensitive lead details are visible only to authorised roles. Do not export or share enquiry data outside approved business processes.</p>
  </div>;
}
