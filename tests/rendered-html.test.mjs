import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  const worker = await import(workerUrl.href);
  const request = new Request("https://voice-lab.example/");
  return worker.default.fetch(request, {}, { waitUntil() {}, passThroughOnException() {} });
}

test("server-renders the VoiceLab test page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>VoiceLab by ACCUPASS<\/title>/i);
  assert.match(html, /XAI REALTIME VOICE AGENTS/);
  assert.match(html, /ACCUPASS 客服助手/);
  assert.match(html, /agent_Xg7j3qp016OzCiiH/);
  assert.match(html, /https:\/\/accupass\.uservoice\.com\//);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
});

test("keeps agent configuration and API-key safety documented", async () => {
  const [page, envExample, readme] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../.env.example", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
  ]);
  assert.match(page, /const AGENTS: Agent\[\]/);
  assert.match(page, /agent_replace_with_new_id/);
  assert.match(envExample, /^XAI_API_KEY=$/m);
  assert.match(readme, /私密 Relay/);
  assert.doesNotMatch(page, /XAI_API_KEY/);
});
