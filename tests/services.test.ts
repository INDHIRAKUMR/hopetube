import test from "node:test";
import assert from "node:assert/strict";
import { getService, services } from "../src/data/services";
import { createPageMetadata } from "../src/lib/seo";

test("service slugs are unique and URL-safe", () => {
  const slugs = services.map((service) => service.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

test("every service has the content required for a detail page", () => {
  for (const service of services) {
    assert.ok(service.title.length > 3);
    assert.ok(service.summary.length > 20);
    assert.ok(service.challenges.length > 0);
    assert.ok(service.capabilities.length > 0);
    assert.ok(service.deliverables.length > 0);
    assert.ok(service.approach.length > 0);
    assert.ok(service.considerations.length > 0);
  }
});

test("service lookup returns a matching record and rejects unknown slugs", () => {
  assert.equal(getService("web-engineering")?.title, "Custom web engineering");
  assert.equal(getService("not-a-real-service"), undefined);
});


test("page metadata includes canonical and route-specific social URL", () => {
  const metadata = createPageMetadata("Solutions", "Capability overview", "/solutions");
  assert.equal(metadata.alternates?.canonical, "/solutions");
  assert.equal(String(metadata.openGraph?.url), "https://dofacle.com/solutions");
});
