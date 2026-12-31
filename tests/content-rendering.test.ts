import test from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { ContentBlocks } from "../src/components/content-blocks";

test("CMS text is rendered as text and not interpreted as HTML", () => {
  const html = renderToStaticMarkup({
    type: ContentBlocks,
    props: { body: { sections: [{ type: "paragraph", text: "<script>alert(1)</script>" }] } },
  } as never);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<script>/);
});

test("CMS CTA blocks reject non-HTTPS external destinations", () => {
  const html = renderToStaticMarkup({
    type: ContentBlocks,
    props: { body: { sections: [
      { type: "cta", label: "Unsafe", href: "javascript:alert(1)" },
      { type: "cta", label: "Safe", href: "https://example.com/project" },
    ] } },
  } as never);
  assert.doesNotMatch(html, /javascript:/);
  assert.match(html, /https:\/\/example\.com\/project/);
  assert.match(html, /rel="noopener noreferrer"/);
});

test("CMS block renderer bounds the number of rendered sections", () => {
  const sections = Array.from({ length: 80 }, (_, index) => ({ type: "paragraph", text: String(index) }));
  const html = renderToStaticMarkup({
    type: ContentBlocks,
    props: { body: { sections } },
  } as never);
  assert.equal((html.match(/<p>/g) ?? []).length, 60);
});
