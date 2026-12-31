"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type ContentItem = { id:string; content_type:string; title:string; slug:string; summary:string; body:Record<string,unknown>; seo:Record<string,unknown>; status:string; updated_at:string };
type LeadItem = { id:string; name:string; email:string; phone:string|null; organisation:string|null; website:string|null; service_interest:string; challenge_description:string; scope:string|null; timeline:string|null; budget_range:string|null; status:string; created_at:string };
type BlockType = "heading" | "paragraph" | "list" | "callout" | "cta";
type EditorBlock = { type:BlockType; text?:string; level?:2|3; items?:string[]; title?:string; label?:string; href?:string };

function readBlocks(body:Record<string,unknown>):EditorBlock[] {
  if (!Array.isArray(body.sections)) return [];
  return body.sections.flatMap((raw):EditorBlock[] => {
    if (!raw || typeof raw !== "object") return [];
    const item = raw as Record<string,unknown>;
    if (item.type === "heading" && typeof item.text === "string") return [{type:"heading",text:item.text,level:item.level===3?3:2}];
    if (item.type === "paragraph" && typeof item.text === "string") return [{type:"paragraph",text:item.text}];
    if (item.type === "list" && Array.isArray(item.items)) return [{type:"list",items:item.items.filter((value):value is string=>typeof value==="string")}];
    if (item.type === "callout" && typeof item.text === "string") return [{type:"callout",title:typeof item.title==="string"?item.title:"",text:item.text}];
    if (item.type === "cta" && typeof item.label === "string" && typeof item.href === "string") return [{type:"cta",label:item.label,href:item.href}];
    return [];
  }).slice(0,60);
}

export function AdminConsole({ content, leads, role }: { content:ContentItem[]; leads:LeadItem[]; role:string }) {
  const router=useRouter();
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [editingId,setEditingId]=useState("");
  const [title,setTitle]=useState("");
  const [slug,setSlug]=useState("");
  const [contentType,setContentType]=useState("page");
  const [summary,setSummary]=useState("");
  const [blocks,setBlocks]=useState<EditorBlock[]>([]);
  const [newBlockType,setNewBlockType]=useState<BlockType>("paragraph");
  const [seoTitle,setSeoTitle]=useState("");
  const [seoDescription,setSeoDescription]=useState("");
  const [leadStatuses,setLeadStatuses]=useState<Record<string,string>>({});

  function beginEdit(item:ContentItem) {
    setEditingId(item.id);setTitle(item.title);setSlug(item.slug);setContentType(item.content_type);setSummary(item.summary||"");
    setBlocks(readBlocks(item.body||{}));
    setSeoTitle(typeof item.seo?.title==="string"?item.seo.title:"");
    setSeoDescription(typeof item.seo?.description==="string"?item.seo.description:"");
    document.getElementById("admin-content-editor")?.scrollIntoView({behavior:"smooth",block:"center"});
  }

  function resetEditor() {
    setEditingId("");setTitle("");setSlug("");setSummary("");setContentType("page");setBlocks([]);setSeoTitle("");setSeoDescription("");
  }

  function addBlock() {
    const templates:Record<BlockType,EditorBlock> = {
      heading:{type:"heading",level:2,text:"Section heading"},
      paragraph:{type:"paragraph",text:"Write your paragraph here."},
      list:{type:"list",items:["First item","Second item"]},
      callout:{type:"callout",title:"Key point",text:"Add a useful supporting note."},
      cta:{type:"cta",label:"Start a conversation",href:"/contact"},
    };
    setBlocks((current)=>[...current,templates[newBlockType]].slice(0,60));
  }

  function updateBlock(index:number,patch:Partial<EditorBlock>) {
    setBlocks((current)=>current.map((block,i)=>i===index?{...block,...patch}:block));
  }

  function moveBlock(index:number,direction:-1|1) {
    setBlocks((current)=>{
      const next=[...current];const target=index+direction;
      if(target<0||target>=next.length)return current;
      [next[index],next[target]]=[next[target],next[index]];
      return next;
    });
  }

  async function saveContent(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();setBusy(true);setMessage("");
    try {
      const payload={contentType,title,slug,summary,body:{sections:blocks},seo:{title:seoTitle,description:seoDescription},status:"draft"};
      const response=await fetch(editingId?"/api/admin/content/"+editingId:"/api/admin/content",{method:editingId?"PATCH":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(editingId?{title,slug,summary,body:{sections:blocks},seo:{title:seoTitle,description:seoDescription}}:payload)});
      const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not save content.");
      setMessage(editingId?"Content updated.":"Draft created.");resetEditor();router.refresh();
    } catch(error) { setMessage(error instanceof Error?error.message:"Could not save content."); }
    finally { setBusy(false); }
  }

  async function updateContent(item:ContentItem,status:string) {
    setMessage("");
    try {
      const response=await fetch("/api/admin/content/"+item.id,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});
      const data=await response.json();if(!response.ok)throw new Error(data.error||"Update failed.");
      setMessage(item.title+" updated.");router.refresh();
    } catch(error) { setMessage(error instanceof Error?error.message:"Update failed."); }
  }

  async function deleteContent(item:ContentItem) {
    if(!window.confirm("Permanently delete “"+item.title+"” and its revision history?"))return;
    try {
      const response=await fetch("/api/admin/content/"+item.id,{method:"DELETE"});
      const data=await response.json();if(!response.ok)throw new Error(data.error||"Delete failed.");
      setMessage("Content deleted.");router.refresh();
    } catch(error) { setMessage(error instanceof Error?error.message:"Delete failed."); }
  }

  async function updateLead(lead:LeadItem) {
    const status=leadStatuses[lead.id]||lead.status;
    try {
      const response=await fetch("/api/admin/leads/"+lead.id,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});
      const data=await response.json();if(!response.ok)throw new Error(data.error||"Lead update failed.");
      setMessage("Lead status updated.");router.refresh();
    } catch(error) { setMessage(error instanceof Error?error.message:"Lead update failed."); }
  }

  async function signOut() {
    try { await fetch("/api/admin/logout",{method:"POST"}); }
    finally { router.replace("/admin/login");router.refresh(); }
  }

  return <div className="admin-console">
    <div className="admin-topline"><div><p className="eyebrow">Workspace / {role}</p><h1>Content & enquiries</h1></div><button className="button button-outline-admin" type="button" onClick={signOut}>Sign out</button></div>
    <p className="admin-message" role="status" aria-live="polite">{message}</p>
    {role==="owner"||role==="editor"?<section className="admin-section">
      <div className="admin-section-heading"><div><p className="eyebrow">Content management</p><h2>{editingId?"Edit content":"Create a draft"}</h2></div><span>Only owner accounts can publish.</span></div>
      <form id="admin-content-editor" className="admin-content-form" onSubmit={saveContent}>
        <label>Content type<select disabled={Boolean(editingId)} value={contentType} onChange={(e)=>setContentType(e.target.value)}><option value="page">Page</option><option value="service">Service</option><option value="work">Work</option><option value="faq">FAQ</option><option value="insight">Insight</option></select></label>
        <label>Title<input required minLength={2} maxLength={180} value={title} onChange={(e)=>setTitle(e.target.value)} /></label>
        <label>Slug<input required maxLength={180} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={slug} onChange={(e)=>setSlug(e.target.value)} /></label>
        <label>Summary<input maxLength={500} value={summary} onChange={(e)=>setSummary(e.target.value)} /></label>
        <div className="admin-seo-fields"><p className="eyebrow">Search appearance</p><label>SEO title <small>Optional · keep it concise</small><input maxLength={70} value={seoTitle} onChange={(e)=>setSeoTitle(e.target.value)} /></label><label>SEO description <small>Optional · describe this page clearly</small><textarea rows={3} maxLength={180} value={seoDescription} onChange={(e)=>setSeoDescription(e.target.value)} /></label></div>
        <div className="admin-block-editor">
          <div className="admin-block-toolbar"><div><p className="eyebrow">Page content</p><h3>Build sections</h3></div><div className="admin-add-block"><select aria-label="New section type" value={newBlockType} onChange={(e)=>setNewBlockType(e.target.value as BlockType)}><option value="paragraph">Paragraph</option><option value="heading">Heading</option><option value="list">List</option><option value="callout">Callout</option><option value="cta">Call to action</option></select><button className="button button-dark" type="button" onClick={addBlock} disabled={blocks.length>=60}>Add section +</button></div></div>
          {blocks.length===0?<p className="admin-empty-blocks">No sections yet. Add a paragraph, heading, list, callout, or action link.</p>:null}
          {blocks.map((block,index)=><fieldset className="admin-block" key={index}><legend>Section {index+1} · {block.type}</legend><div className="admin-block-controls"><button type="button" onClick={()=>moveBlock(index,-1)} disabled={index===0} aria-label={"Move section "+(index+1)+" up"}>↑</button><button type="button" onClick={()=>moveBlock(index,1)} disabled={index===blocks.length-1} aria-label={"Move section "+(index+1)+" down"}>↓</button><button type="button" onClick={()=>setBlocks((current)=>current.filter((_,i)=>i!==index))} aria-label={"Remove section "+(index+1)}>Remove</button></div>
            {block.type==="heading"?<><label>Heading<input maxLength={180} value={block.text||""} onChange={(e)=>updateBlock(index,{text:e.target.value})}/></label><label>Level<select value={block.level||2} onChange={(e)=>updateBlock(index,{level:Number(e.target.value) as 2|3})}><option value={2}>Section heading (H2)</option><option value={3}>Subheading (H3)</option></select></label></>:null}
            {block.type==="paragraph"?<label>Paragraph<textarea rows={4} maxLength={5000} value={block.text||""} onChange={(e)=>updateBlock(index,{text:e.target.value})}/></label>:null}
            {block.type==="list"?<label>List items <small>One item per line</small><textarea rows={4} maxLength={5000} value={(block.items||[]).join("\n")} onChange={(e)=>updateBlock(index,{items:e.target.value.split("\n").map((item)=>item.trim()).filter(Boolean).slice(0,30)})}/></label>:null}
            {block.type==="callout"?<><label>Callout title<input maxLength={160} value={block.title||""} onChange={(e)=>updateBlock(index,{title:e.target.value})}/></label><label>Callout text<textarea rows={3} maxLength={2000} value={block.text||""} onChange={(e)=>updateBlock(index,{text:e.target.value})}/></label></>:null}
            {block.type==="cta"?<><label>Link label<input maxLength={100} value={block.label||""} onChange={(e)=>updateBlock(index,{label:e.target.value})}/></label><label>Destination<input maxLength={500} placeholder="/contact or https://example.com" value={block.href||""} onChange={(e)=>updateBlock(index,{href:e.target.value})}/></label></>:null}
          </fieldset>)}
        </div>
        <div className="admin-form-actions"><button className="button button-dark" type="submit" disabled={busy}>{busy?"Saving…":editingId?"Save changes":"Save draft"} <span aria-hidden="true">↗</span></button>{editingId?<button className="button button-outline-admin" type="button" onClick={resetEditor}>Cancel edit</button>:null}</div>
      </form>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Content</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead><tbody>{content.map((item)=><tr key={item.id}><td><strong>{item.title}</strong><small>/{item.slug}</small></td><td>{item.content_type}</td><td>{item.status}</td><td className="admin-actions"><Link href={"/admin/preview/"+item.id}>Preview</Link>{(role==="owner"||item.status!=="published")?<button type="button" onClick={()=>beginEdit(item)}>Edit</button>:null}{item.status!=="published"&&role==="owner"?<button type="button" onClick={()=>updateContent(item,"published")}>Publish</button>:null}{item.status==="published"&&role==="owner"?<button type="button" onClick={()=>updateContent(item,"draft")}>Unpublish</button>:null}{role==="owner"?<button type="button" onClick={()=>deleteContent(item)}>Delete</button>:null}</td></tr>)}{content.length===0?<tr><td colSpan={4}>No content entries yet.</td></tr>:null}</tbody></table></div>
    </section>:null}
    {role==="owner"||role==="lead_manager"?<section className="admin-section">
      <div className="admin-section-heading"><div><p className="eyebrow">Lead management</p><h2>Recent enquiries</h2></div><span>Private customer information — handle carefully.</span></div>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Enquiry</th><th>Interest</th><th>Status</th><th>Update</th></tr></thead><tbody>{leads.map((lead)=><tr key={lead.id}><td className="lead-detail-cell"><strong>{lead.name}</strong><small>{lead.email}{lead.phone?" · "+lead.phone:""}{lead.organisation?" · "+lead.organisation:""}</small><p>{lead.challenge_description}</p><small>{[lead.website,lead.scope,lead.timeline,lead.budget_range].filter(Boolean).join(" · ")}</small></td><td>{lead.service_interest}</td><td>{lead.status}</td><td className="admin-actions"><select aria-label={"Status for "+lead.name} value={leadStatuses[lead.id]||lead.status} onChange={(e)=>setLeadStatuses((old)=>({...old,[lead.id]:e.target.value}))}><option value="new">New</option><option value="reviewing">Reviewing</option><option value="qualified">Qualified</option><option value="in_progress">In progress</option><option value="closed">Closed</option><option value="spam">Spam</option></select><button type="button" onClick={()=>updateLead(lead)}>Save</button></td></tr>)}{leads.length===0?<tr><td colSpan={4}>No enquiries yet.</td></tr>:null}</tbody></table></div>
    </section>:null}
    <p className="admin-footnote">Sensitive lead details are visible only to authorised roles. Do not export or share enquiry data outside approved business processes.</p>
  </div>;
}
