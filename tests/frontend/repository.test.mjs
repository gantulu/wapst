import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";

test("manifest is valid and standalone", async () => {
  const manifest=JSON.parse(await readFile("manifest.webmanifest","utf8"));
  assert.equal(manifest.start_url,"./");
  assert.equal(manifest.display,"standalone");
  assert.ok(manifest.icons.length>0);
});
test("service worker precache entries exist", async () => {
  const source=await readFile("sw.js","utf8");
  const match=source.match(/const APP_SHELL=\[([\s\S]*?)\];/);
  assert.ok(match);
  const paths=[...match[1].matchAll(/"([^"]+)"/g)].map(item=>item[1]);
  for(const item of paths) {
    const normalized=item==="."||item==="./" ? "." : item.replace(/^\.\//,"");
    assert.ok(existsSync(normalized), `missing ${item}`);
  }
});
test("frontend config has no privileged credential literal", async () => {
  const config=await readFile("src/core/config.js","utf8");
  assert.match(config,/supabasePublishableKey/);
  assert.doesNotMatch(config,/sb_secret_|service_role|EAA[A-Za-z0-9]/);
});
test("migration enables RLS and revokes direct public roles", async () => {
  const sql=await readFile("supabase/migrations/20261129000000_initial_schema.sql","utf8");
  assert.match(sql,/enable row level security/i);
  assert.match(sql,/revoke all on table public.%I from anon, authenticated/i);
});
