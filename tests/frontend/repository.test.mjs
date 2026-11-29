import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";

test("public manifest is valid and uses project-site relative scope", async () => {
  const manifest = JSON.parse(await readFile("public/manifest.webmanifest", "utf8"));
  assert.equal(manifest.start_url, "./");
  assert.equal(manifest.scope, "./");
  assert.equal(manifest.display, "standalone");
  assert.ok(manifest.icons.length > 0);
});

test("Service Worker app-shell paths exist inside public", async () => {
  const source = await readFile("public/sw.js", "utf8");
  const match = source.match(/const APP_SHELL_PATHS = \[([\s\S]*?)\];/);
  assert.ok(match, "APP_SHELL_PATHS declaration is required");
  const paths = [...match[1].matchAll(/"([^"]+)"/g)].map(item => item[1]);
  assert.ok(paths.length > 0);
  for (const item of paths) {
    const normalized = item === "." || item === "./" ? "index.html" : item.replace(/^\.\//, "");
    assert.ok(existsSync("public/" + normalized), "missing public app-shell path: " + item);
  }
});

test("public deployment directory excludes internal repository material", async () => {
  const walk = async directory => {
    const entries = await readdir(directory, { withFileTypes: true });
    return (await Promise.all(entries.map(entry => {
      const path = directory + "/" + entry.name;
      return entry.isDirectory() ? walk(path) : [path];
    }))).flat();
  };
  const files = await walk("public");
  assert.ok(files.includes("public/index.html"));
  assert.ok(files.includes("public/sw.js"));
  assert.ok(files.every(path => !/(^|\/)(docs|supabase|tests|\.github)(\/|$)/.test(path)));
  assert.ok(files.every(path => !/(^|\/)(package\.json|README\.md)$/.test(path)));
});

test("Service Worker cache is namespaced and API requests bypass caching", async () => {
  const source = await readFile("public/sw.js", "utf8");
  assert.match(source, /const CACHE_PREFIX = "wapst-shell:"/);
  assert.match(source, /LEGACY_CACHE_NAMES = \["wapst-shell-v1"\]/);
  assert.match(source, /cache\.match\(request\)/);
  assert.doesNotMatch(source, /caches\.match\(/);
  assert.ok(source.includes("\\/functions\\/v1\\/"));
  assert.ok(source.includes("\\/rest\\/v1\\/"));
  assert.match(source, /isApiRequest\(url\)/);
});

test("frontend config has no privileged credential literal", async () => {
  const config = await readFile("public/src/core/config.js", "utf8");
  assert.match(config, /supabasePublishableKey/);
  assert.doesNotMatch(config, /sb_secret_|service_role|EAA[A-Za-z0-9]/);
});

test("migration enables RLS and revokes direct public roles", async () => {
  const sql = await readFile("supabase/migrations/20261129000000_initial_schema.sql", "utf8");
  assert.match(sql, /enable row level security/i);
  assert.match(sql, /revoke all on table public.%I from anon, authenticated/i);
});

test("Pages workflow uploads only public directory and validates its boundary", async () => {
  const workflow = await readFile(".github/workflows/pages.yml", "utf8");
  assert.match(workflow, /path: public/);
  assert.match(workflow, /Validate public deployment boundary/);
  assert.match(workflow, /find public\/src/);
  assert.doesNotMatch(workflow, /path: \./);
});

test("chat and contact controls are present in the static frontend", async () => {
  const html = await readFile("public/index.html", "utf8");
  const app = await readFile("public/src/app/bootstrap.js", "utf8");
  const contacts = await readFile("public/src/features/contacts/contact-store.js", "utf8");
  assert.match(html, /id="show-chats"/);
  assert.match(html, /id="show-contacts"/);
  assert.match(html, /id="chat-filters"/);
  assert.match(html, /id="composer"/);
  assert.match(app, /data-filter/);
  assert.match(app, /showContactDialog/);
  assert.match(app, /local-only/);
  assert.match(contacts, /export function saveContact/);
  assert.match(contacts, /export function deleteContact/);
  assert.doesNotMatch(app, /from ["']react["']/i);
});

test("new frontend modules and styles are included in offline app shell", async () => {
  const sw = await readFile("public/sw.js", "utf8");
  for (const path of [
    "./src/features/contacts/contact-store.js",
    "./src/features/settings/settings-panel.js",
    "./src/styles/settings.css",
    "./src/styles/features.css"
  ]) assert.ok(sw.includes(path), "missing offline shell asset: " + path);
});
