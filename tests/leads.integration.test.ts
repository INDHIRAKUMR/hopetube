import test, { after } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import pg from "pg";
import { NextRequest } from "next/server";

const enabled = Boolean(process.env.DATABASE_URL && process.env.TEST_DB_ADMIN_URL);
const testSecret = "ci-only-rate-limit-secret-with-at-least-32-characters";
let appPool: { end: () => Promise<void> } | undefined;
after(async () => { await appPool?.end(); });

function makeRequest(payload:Record<string,unknown>, ip:string, origin="https://dofacle.test") {
  return new NextRequest("https://dofacle.test/api/leads", {
    method: "POST",
    headers: { origin, "content-type": "application/json", "x-real-ip": ip },
    body: JSON.stringify(payload),
  });
}

function leadPayload(email:string, overrides:Record<string,unknown>={}) {
  return {
    name: "CI Integration",
    email,
    phone: "9876543210",
    organisation: "Test organisation",
    serviceInterest: "Custom web engineering",
    challengeDescription: "This is an integration test enquiry with enough detail to pass server validation.",
    contactConsent: false,
    sourcePage: "/contact",
    ...overrides,
  };
}

function createAdminPool() {
  return new pg.Pool({ connectionString: process.env.TEST_DB_ADMIN_URL });
}

test("lead API persists a validated enquiry and its audit event atomically", { skip: !enabled }, async () => {
  process.env.SITE_URL = "https://dofacle.test";
  process.env.RATE_LIMIT_SECRET = testSecret;
  const [{ POST }, { db }] = await Promise.all([
    import("../src/app/api/leads/route"),
    import("../src/lib/db"),
  ]);
  appPool = db;
  const admin = createAdminPool();
  const email = `ci-${randomUUID()}@example.test`;
  const ip = `198.51.100.${Math.floor(Math.random()*200)+1}`;
  let leadId:string|undefined;
  try {
    const response = await POST(makeRequest(leadPayload(email, { contactConsent: true }), ip));
    assert.equal(response.status, 201);
    const body = await response.json() as { reference:string };
    leadId = body.reference;
    const stored = await db.query<{email:string;contact_consent:boolean;consent_text_version:string;consent_timestamp:Date|null}>(
      "SELECT email,contact_consent,consent_text_version,consent_timestamp FROM leads WHERE id=$1",
      [leadId],
    );
    assert.equal(stored.rows[0]?.email, email);
    assert.equal(stored.rows[0]?.contact_consent, true);
    assert.equal(stored.rows[0]?.consent_text_version, "contact-v1");
    assert.ok(stored.rows[0]?.consent_timestamp);
    const audit = await admin.query("SELECT id FROM audit_logs WHERE resource_type='lead' AND resource_id=$1 AND action='lead.create'", [leadId]);
    assert.equal(audit.rowCount, 1);
  } finally {
    if (leadId) {
      await admin.query("DELETE FROM audit_logs WHERE resource_id=$1", [leadId]);
      await admin.query("DELETE FROM leads WHERE id=$1", [leadId]);
    }
    await admin.query("DELETE FROM request_rate_limits WHERE bucket='public-lead'");
    await admin.end();
  }
});

test("lead API rejects missing phone when optional phone/WhatsApp consent is selected", { skip: !enabled }, async () => {
  process.env.SITE_URL = "https://dofacle.test";
  process.env.RATE_LIMIT_SECRET = testSecret;
  const { POST } = await import("../src/app/api/leads/route");
  const response = await POST(makeRequest(leadPayload(`ci-${randomUUID()}@example.test`, { phone: "", contactConsent: true }), "198.51.100.220"));
  assert.equal(response.status, 400);
});

test("lead API rejects cross-origin requests", { skip: !enabled }, async () => {
  process.env.SITE_URL = "https://dofacle.test";
  process.env.RATE_LIMIT_SECRET = testSecret;
  const { POST } = await import("../src/app/api/leads/route");
  const response = await POST(makeRequest(leadPayload(`ci-${randomUUID()}@example.test`), "198.51.100.221", "https://attacker.example"));
  assert.equal(response.status, 403);
});

test("lead API enforces its database-backed request limit", { skip: !enabled }, async () => {
  process.env.SITE_URL = "https://dofacle.test";
  process.env.RATE_LIMIT_SECRET = testSecret;
  const [{ POST }, { db }] = await Promise.all([
    import("../src/app/api/leads/route"),
    import("../src/lib/db"),
  ]);
  appPool = db;
  const admin = createAdminPool();
  const ip = `203.0.113.${Math.floor(Math.random()*200)+1}`;
  const emails = Array.from({length:6},()=>`ci-${randomUUID()}@example.test`);
  const createdIds:string[]=[];
  try {
    for (let index=0;index<5;index++) {
      const response=await POST(makeRequest(leadPayload(emails[index]),ip));
      assert.equal(response.status,201);
      const body=await response.json() as {reference:string};
      createdIds.push(body.reference);
    }
    const limited=await POST(makeRequest(leadPayload(emails[5]),ip));
    assert.equal(limited.status,429);
  } finally {
    if (createdIds.length) {
      await admin.query("DELETE FROM audit_logs WHERE resource_id = ANY($1::text[])",[createdIds]);
      await admin.query("DELETE FROM leads WHERE id = ANY($1::uuid[])",[createdIds]);
    }
    await admin.query("DELETE FROM request_rate_limits WHERE bucket='public-lead'");
    await admin.end();
  }
});

test("runtime database role cannot create or modify privileged admin accounts", { skip: !enabled }, async () => {
  const { db } = await import("../src/lib/db");
  appPool = db;
  const result = await db.query<{can_insert_admin:boolean;can_read_admin:boolean;can_update_role:boolean;can_update_password:boolean;can_update_login:boolean}>(
    `SELECT
      has_table_privilege(current_user,'admin_users','INSERT') AS can_insert_admin,
      has_table_privilege(current_user,'admin_users','SELECT') AS can_read_admin,
      has_column_privilege(current_user,'admin_users','role','UPDATE') AS can_update_role,
      has_column_privilege(current_user,'admin_users','password_hash','UPDATE') AS can_update_password,
      has_column_privilege(current_user,'admin_users','last_login_at','UPDATE') AS can_update_login`,
  );
  assert.equal(result.rows[0]?.can_insert_admin, false);
  assert.equal(result.rows[0]?.can_read_admin, true);
  assert.equal(result.rows[0]?.can_update_role, false);
  assert.equal(result.rows[0]?.can_update_password, false);
  assert.equal(result.rows[0]?.can_update_login, true);
});
