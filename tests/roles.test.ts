import test from "node:test";
import assert from "node:assert/strict";
import { canManageContent, canManageLeads } from "../src/lib/admin-auth";

test("owner can manage content and leads", () => {
  assert.equal(canManageContent("owner"), true);
  assert.equal(canManageLeads("owner"), true);
});

test("editor can manage content but not lead records", () => {
  assert.equal(canManageContent("editor"), true);
  assert.equal(canManageLeads("editor"), false);
});

test("lead manager can manage leads but not CMS content", () => {
  assert.equal(canManageContent("lead_manager"), false);
  assert.equal(canManageLeads("lead_manager"), true);
});
