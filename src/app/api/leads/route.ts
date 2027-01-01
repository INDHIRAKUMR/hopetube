import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db, isDatabaseConfigured } from "@/lib/db";
import { consumeRateLimit, isSameOrigin, requestAddressKey } from "@/lib/security";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  website: z.string().trim().url().max(300).optional().or(z.literal("")),
  serviceInterest: z.string().trim().min(2).max(80),
  challengeDescription: z.string().trim().min(20).max(5000),
  scope: z.string().trim().max(120).optional().or(z.literal("")),
  timeline: z.string().trim().max(80).optional().or(z.literal("")),
  budgetRange: z.string().trim().max(80).optional().or(z.literal("")),
  contactConsent: z.boolean().default(false),
  sourcePage: z.string().trim().max(200).regex(/^\\/[a-zA-Z0-9/_-]*$/).optional(),
  websiteField: z.string().max(0).optional(),
}).superRefine((lead, context) => {
  if (lead.contactConsent && !lead.phone?.trim()) {
    context.addIssue({ code: "custom", path: ["phone"], message: "Enter a phone number to allow phone or WhatsApp follow-up." });
  }
});

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  if (!(await isDatabaseConfigured()) || !process.env.RATE_LIMIT_SECRET || process.env.RATE_LIMIT_SECRET.length < 32) {
    return NextResponse.json({ error: "Enquiry service is not configured yet." }, { status: 503 });
  }

  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > 20000) return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
  let raw: unknown;
  try { raw = JSON.parse(rawText); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }
  if (raw && typeof raw === "object" && "websiteField" in raw && (raw as {websiteField?: string}).websiteField) {
    return NextResponse.json({ received: true }, { status: 202 });
  }
  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Please check the required fields and try again.", issues: parsed.error.flatten().fieldErrors }, { status: 400 });

  try {
    const allowed = await consumeRateLimit("public-lead", requestAddressKey(request), 5, 900);
    if (!allowed) return NextResponse.json({ error: "Too many enquiries from this connection. Please try again later." }, { status: 429 });
    const lead = parsed.data;
    const consentVersion = "contact-v1";
    const client = await db.connect();
    let leadId: string;
    try {
      await client.query("BEGIN");
      const result = await client.query<{ id: string }>(
        `INSERT INTO leads
         (name,email,phone,organisation,website,service_interest,challenge_description,scope,timeline,budget_range,contact_consent,consent_text_version,consent_timestamp,source_page)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,CASE WHEN $11 THEN now() ELSE NULL END,$13)
         RETURNING id`,
        [lead.name,lead.email.toLowerCase(),lead.phone || null,lead.organisation || null,lead.website || null,lead.serviceInterest,lead.challengeDescription,lead.scope || null,lead.timeline || null,lead.budgetRange || null,lead.contactConsent,lead.contactConsent ? consentVersion : null,lead.sourcePage || null],
      );
      leadId = result.rows[0].id;
      await client.query("INSERT INTO audit_logs (action,resource_type,resource_id,metadata) VALUES ('lead.create','lead',$1,$2::jsonb)", [leadId,JSON.stringify({sourcePage:lead.sourcePage||null})]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
    return NextResponse.json({ received: true, reference: leadId }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not save your enquiry. Please try again later." }, { status: 503 });
  }
}
