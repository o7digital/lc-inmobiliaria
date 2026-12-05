import test from "node:test";
import assert from "node:assert/strict";
import { createOliviaGateway } from "../src/lib/olivia/gateway";

const origin = "https://lcinmobiliaria.com.mx";
const key = "lc-test-only-gateway-key-never-a-production-credential-123456";
const json = (data: object) => new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
const request = (action: string, options: RequestInit = {}) => new Request(origin + "/api/olivia/" + action, options);
async function session(handle: ReturnType<typeof createOliviaGateway>) {
  const result = await handle(request("session"), "session");
  assert.equal(result.status, 200);
  const cookie = result.headers.get("set-cookie")!;
  assert.match(cookie, /HttpOnly; SameSite=Strict/);
  assert.match(cookie, /; Secure/);
  return { cookie: cookie.split(";")[0], identity: (await result.json()).identity };
}
const body = { message: "¿Cuánto cuesta Jardines de San Mateo?", language: "es", consent: true, conversationId: "11111111-1111-4111-8111-111111111111", pagePath: "/propiedades/casa-en-venta-san-mateo" };
async function post(handle: ReturnType<typeof createOliviaGateway>, updates: object = {}) {
  const s = await session(handle);
  return handle(request("chat", { method: "POST", headers: { Origin: origin, Cookie: s.cookie, "Content-Type": "application/json", "X-Olivia-Widget-Identity": s.identity }, body: JSON.stringify({ ...body, ...updates }) }), "chat");
}

test("status requires the configured LC 3.6 backend identity", async () => {
  assert.equal((await createOliviaGateway("")(request("status"), "status")).status, 503);
  for (const site of ["lcinmobiliaria", "other"]) {
    const handle = createOliviaGateway(key, (async () => json({ status: "ok", version: "3.6.0", site, provider_configured: true })) as typeof fetch);
    const response = await handle(request("status"), "status");
    assert.equal(response.status, site === "lcinmobiliaria" ? 200 : 503);
    assert.equal((await response.json()).available, site === "lcinmobiliaria");
  }
});

test("chat requires same-origin requests, signed sessions and explicit consent", async () => {
  const handle = createOliviaGateway(key, (async () => { throw Error("No upstream call is permitted"); }) as typeof fetch);
  assert.equal((await handle(request("chat", { method: "POST", headers: { Origin: "https://other.invalid" } }), "chat")).status, 403);
  assert.equal((await handle(request("chat", { method: "POST", headers: { Origin: origin } }), "chat")).status, 401);
  assert.equal((await post(handle, { consent: false })).status, 400);
  assert.equal((await post(handle, { clientCode: "other" })).status, 400);
  assert.equal((await post(handle, { history: [] })).status, 400);
  assert.equal((await post(handle, { pagePath: "https://other.invalid" })).status, 400);
  assert.equal((await post(handle, { language: "unknown" })).status, 400);
  assert.equal((await post(handle, { message: "x".repeat(17000) })).status, 413);
});

test("the seven languages preserve the current property and use server-owned conversation IDs", async () => {
  const calls: { url: string; payload: Record<string, unknown> }[] = [];
  const handle = createOliviaGateway(key, (async (url, options) => {
    calls.push({ url: String(url), payload: JSON.parse(String(options?.body)) });
    return json({ reply: "LC: 7,000,000 MXN", clientCode: "lcinmobiliaria", version: "3.6.0", model: "test-model", secret: "must not be exposed", action: "unapproved" });
  }) as typeof fetch);
  for (const language of ["es", "en", "fr", "it", "de", "pt", "ru"]) {
    const response = await post(handle, { language });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { reply: "LC: 7,000,000 MXN", clientCode: "lcinmobiliaria", version: "3.6.0", model: "test-model" });
  }
  assert.equal(calls.length, 7);
  for (const call of calls) {
    assert.equal(call.url, "https://olivia.o7digitalgroup.com/lc-inmobiliaria/chat");
    assert.match(String(call.payload.conversation_id), /^[a-f0-9]{48}$/);
    assert.notEqual(call.payload.conversation_id, body.conversationId);
    assert.equal(call.payload.page_path, body.pagePath);
    assert.equal(call.payload.consent, true);
    assert.equal(call.payload.history, undefined);
  }
  assert.equal(new Set(calls.map(c => c.payload.conversation_id)).size, 7);
});

test("wrong-tenant or unavailable model responses fail without fabricating an answer", async () => {
  for (const response of [json({ reply: "Other tenant", clientCode: "other", version: "3.6.0", model: "test" }), new Response("Unavailable", { status: 503 })]) {
    const handle = createOliviaGateway(key, (async () => response) as typeof fetch);
    const result = await post(handle);
    assert.equal(result.status, 502);
    assert.equal((await result.json()).reply, undefined);
  }
});
