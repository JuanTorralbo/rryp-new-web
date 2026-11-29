import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = path.join(root, "dist");
const cli = path.join(root, "node_modules/wrangler/bin/wrangler.js");
await fs.access(path.join(dist, "index.html"));
const sandbox = await fs.mkdtemp(path.join(os.tmpdir(), "rryp-pages-"));

let worker;
let output = "";
let origin;

function readOutput(chunk) {
  output = (output + chunk).slice(-16000);
}

async function startPages() {
  // Run outside the checkout so Wrangler doesn't load its .dev.vars or .env.
  await fs.cp(path.join(root, "functions"), path.join(sandbox, "functions"), { recursive: true });
  await fs.symlink(path.join(root, "src"), path.join(sandbox, "src"), "dir");
  const env = { ...process.env, CLOUDFLARE_INCLUDE_PROCESS_ENV: "false", WRANGLER_SEND_METRICS: "false" };
  for (const name of ["GROQ_API_KEY", "RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL", "TURNSTILE_SECRET_KEY", "CONTACT_ALLOWED_ORIGINS"]) delete env[name];

  worker = spawn(process.execPath, [
    cli, "pages", "dev", dist,
    "--ip", "127.0.0.1", "--port", "0", "--compatibility-date", "2026-11-27",
  ], { cwd: sandbox, env, stdio: ["ignore", "pipe", "pipe"] });

  worker.stdout.setEncoding("utf8").on("data", readOutput);
  worker.stderr.setEncoding("utf8").on("data", readOutput);
  for (let attempt = 0; attempt < 300; attempt++) {
    const ready = output.match(/Ready on (http:\/\/127\.0\.0\.1:\d+)/);
    if (ready) return ready[1];
    if (worker.exitCode !== null || worker.signalCode !== null) break;
    await delay(100);
  }

  throw new Error("Wrangler did not start within 30 seconds.");
}

function request(url, options = {}) {
  return fetch(origin + url, { redirect: "manual", signal: AbortSignal.timeout(10000), ...options });
}

async function assertStatus(url, expected, options) {
  const response = await request(url, options);
  assert.equal(response.status, expected, `${options?.method ?? "GET"} ${url}`);
  return response;
}

async function assertHeaders() {
  const home = await assertStatus("/", 200, { method: "HEAD" });
  assert.equal(home.headers.get("Cache-Control"), "public, max-age=0, must-revalidate");
  assert.match(home.headers.get("Content-Security-Policy") ?? "", /default-src 'self'/);

  const hashedCss = (await fs.readdir(path.join(dist, "_astro"))).find((filename) => filename.endsWith(".css"));
  assert.ok(hashedCss, "Missing hashed stylesheet");
  const checks = [
    [`/_astro/${hashedCss}`, "public, max-age=31536000, immutable"],
    ["/assets/logos/favicon.png", "public, max-age=86400, stale-while-revalidate=604800"],
    ["/assets/guides/guia-divorcio-internacional-rryp-global.pdf", "public, max-age=604800, stale-while-revalidate=2592000"],
    ["/data/rag-fr.json", "public, max-age=3600, stale-while-revalidate=86400"],
    ["/sitemap.xml", "public, max-age=3600, stale-while-revalidate=86400"],
  ];
  for (const [url, cache] of checks) {
    const response = await assertStatus(url, 200, { method: "HEAD" });
    assert.equal(response.headers.get("Cache-Control"), cache, url);
  }
  console.log("HTML, assets, PDF, editorial index and sitemap cache policies passed.");
}

async function assertRedirects() {
  const rules = (await fs.readFile(path.join(dist, "_redirects"), "utf8"))
    .split("\n").filter((line) => line.startsWith("/"))
    .map((line) => line.trim().split(/\s+/));
  for (let offset = 0; offset < rules.length; offset += 16) {
    await Promise.all(rules.slice(offset, offset + 16).map(async ([source, destination, code]) => {
      const route = source.replace("*", "rryp-route-test/");
      const response = await assertStatus(route, Number(code), { method: "HEAD" });
      assert.equal(response.headers.get("Location"), destination, route);
    }));
  }
  const destinations = [...new Set(rules.map(([, url]) => url))];
  for (let offset = 0; offset < destinations.length; offset += 16) {
    await Promise.all(destinations.slice(offset, offset + 16).map((url) =>
      assertStatus(url, 200, { method: "HEAD" })));
  }
  await Promise.all(["/", "/fr/", "/ar/", "/es/contacto/", "/assets/guides/guia-divorcio-internacional-rryp-global.pdf"]
    .map((url) => assertStatus(url, 200, { method: "HEAD" })));
  await assertStatus("/es/smoke-test-missing-page/", 404, { method: "HEAD" });
  console.log(`${rules.length} redirects and ${destinations.length} distinct destinations passed in Cloudflare Pages.`);
}

async function assertApi() {
  const routes = JSON.parse(await fs.readFile(path.join(dist, "_routes.json"), "utf8"));
  assert.deepEqual(routes, { version: 1, include: ["/api/*"], exclude: [] });
  const assistant = "/api/legal-intelligence";
  const contact = "/api/contact";
  const status = await assertStatus(`${assistant}/status`, 200);
  assert.equal((await status.json()).connected, false);
  assert.equal(status.headers.get("Cache-Control"), "no-store");

  const sameOrigin = { Origin: origin };
  const contentType = { "Content-Type": "application/json; charset=utf-8", ...sameOrigin };
  const inquiry = { name: "Prueba local", email: "local@example.test", message: "Datos de prueba", consent: true };
  const post = (url, content, expected) =>
    assertStatus(url, expected, { method: "POST", headers: contentType, body: content });

  for (const [url, data, maxSize] of [
    [contact, inquiry, 40 * 1024],
    [assistant, { message: "Consulta de prueba", lang: "ar" }, 64 * 1024],
  ]) {
    await assertStatus(url, 415, { method: "POST", body: "{}", headers: sameOrigin });
    await post(url, "[", 400);
    await post(url, "[]", 400);
    await post(url, JSON.stringify({ message: "x".repeat(maxSize) }), 413);
    const body = new ReadableStream({
      start(controller) {
        const bytes = new TextEncoder().encode(" ".repeat(maxSize / 2 + 1));
        controller.enqueue(bytes);
        controller.enqueue(bytes);
        controller.close();
      },
    });
    await assertStatus(url, 413, { method: "POST", body, headers: contentType, duplex: "half" });
    const unavailable = await post(url, JSON.stringify(data), 503);
    assert.equal(unavailable.headers.get("Cache-Control"), "no-store");
    assert.equal(unavailable.headers.get("X-Content-Type-Options"), "nosniff");
  }
  await post(contact, JSON.stringify({ ...inquiry, consent: false }), 400);
  // Solo se aceptan envíos desde la propia web.
  const json = JSON.stringify(inquiry);
  await assertStatus(contact, 403, { method: "POST", body: json, headers: { "Content-Type": "application/json" } });
  await assertStatus(contact, 403, { method: "POST", body: json, headers: { "Content-Type": "application/json", Origin: "https://example.com" } });
  await post(contact, JSON.stringify({ ...inquiry, website: "bot" }), 200);
  await post(assistant, JSON.stringify({ message: "" }), 400);
  const unconfigured = await assertStatus("/api/sanity-webhook", 503, { method: "POST", body: "{}" });
  assert.equal(unconfigured.headers.get("Cache-Control"), "no-store");
  console.log("API request validation, origin checks, body limits and unavailable-provider responses passed.");
}

async function assertSanitySignature() {
  // Mismo formato que @sanity/webhook: cabecera "t=<ms>,v1=<base64url HMAC-SHA256>".
  const { sanitySignature, verifySanityRequest } = await import("../functions/api/sanity-webhook.ts");
  const secret = "secreto-de-prueba";
  const body = JSON.stringify({ _id: "abc", _type: "legalArticle" });
  const now = Date.now();
  const header = `t=${now},v1=${await sanitySignature(body, String(now), secret)}`;
  assert.equal(await verifySanityRequest(header, body, secret, now), true);
  assert.equal(await verifySanityRequest(header, body + " ", secret, now), false);
  assert.equal(await verifySanityRequest(header, body, "otro-secreto", now), false);
  assert.equal(await verifySanityRequest(header, body, secret, now + 6 * 60 * 1000), false);
  assert.equal(await verifySanityRequest(null, body, secret, now), false);
  assert.equal(await verifySanityRequest("t=abc,v1=xyz", body, secret, now), false);
  console.log("Sanity webhook signature checks passed.");
}

try {
  origin = await startPages();
  await assertHeaders();
  await assertRedirects();
  await assertApi();
  await assertSanitySignature();
} catch (error) {
  console.error(error);
  console.error(output);
  process.exitCode = 1;
} finally {
  if (worker && worker.exitCode === null && worker.signalCode === null) {
    const stopped = once(worker, "exit");
    worker.kill();
    await Promise.race([stopped, delay(3000, undefined, { ref: false })]);
    if (worker.exitCode === null && worker.signalCode === null) worker.kill("SIGKILL");
  }
  await fs.rm(sandbox, { recursive: true, force: true });
}
