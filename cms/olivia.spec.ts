import { test, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { oliviaCopy } from "../src/components/olivia/copy";
import { siteLocales } from "../src/types/siteLocale";

const artifact = homedir() + "/.local/share/lc-inmobiliaria-studio/olivia-2026-12-05";

test("public pages use the seven translations and private pages omit Olivia", async ({ page }) => {
  for (const locale of siteLocales) {
    await page.goto(locale === "es" ? "/" : `/${locale}`);
    await expect(page.getByRole("button", { name: oliviaCopy[locale].open })).toBeVisible();
    await page.getByRole("button", { name: oliviaCopy[locale].open }).click();
    await expect(page.getByRole("dialog")).toContainText(oliviaCopy[locale].welcome);
    await expect(page.getByPlaceholder(oliviaCopy[locale].placeholder)).toBeVisible();
  }
  for (const path of ["/studio", "/admin", "/?studio-preview=1"]) {
    await page.goto(path);
    await expect(page.locator('[data-engine="olivia-v3.6"]')).toHaveCount(0);
  }
});

test("consent gates sessions; failures preserve the question and retry renders text safely", async ({ page }) => {
  let sessions = 0, chats = 0;
  const payloads: Record<string, unknown>[] = [];
  await page.route("**/api/olivia/status", route => route.fulfill({ json: { available: true, clientCode: "lcinmobiliaria", version: "3.6.0" } }));
  await page.route("**/api/olivia/session", route => {
    sessions++;
    return route.fulfill({ json: { identity: "test", clientCode: "lcinmobiliaria", version: "3.6.0" } });
  });
  await page.route("**/api/olivia/chat", route => {
    chats++;
    payloads.push(route.request().postDataJSON());
    if (chats === 1) return route.fulfill({ status: 502, json: { error: "unavailable" } });
    if (chats === 2) return route.fulfill({ status: 401, json: { error: "expired" } });
    return route.fulfill({ json: { reply: '<img src=x onerror="window.unsafe=true"> LC https://lcinmobiliaria.com.mx', clientCode: "lcinmobiliaria", version: "3.6.0", model: "test" } });
  });
  await page.goto("/fr/properties/casa-en-venta-san-mateo");
  await page.getByRole("button", { name: oliviaCopy.fr.open }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText(oliviaCopy.fr.online);
  await page.getByPlaceholder(oliviaCopy.fr.placeholder).fill("Quel est son prix ?");
  await expect(dialog.getByRole("button", { name: oliviaCopy.fr.send, exact: true })).toBeDisabled();
  expect(sessions).toBe(0);
  expect(chats).toBe(0);
  await dialog.getByRole("checkbox").check();
  await dialog.getByRole("button", { name: oliviaCopy.fr.send, exact: true }).click();
  await expect(dialog.getByRole("alert")).toContainText(oliviaCopy.fr.error);
  await expect(page.getByPlaceholder(oliviaCopy.fr.placeholder)).toHaveValue("Quel est son prix ?");
  await dialog.getByRole("button", { name: oliviaCopy.fr.send, exact: true }).click();
  await expect(dialog.getByRole("log")).toContainText("<img src=x");
  expect(sessions).toBe(2);
  expect(chats).toBe(3);
  expect(payloads[0]).toMatchObject({ language: "fr", consent: true, pagePath: "/fr/properties/casa-en-venta-san-mateo" });
  await expect(dialog.getByRole("log").locator("img")).toHaveCount(0);
  await expect(dialog.getByRole("log").getByText("Quel est son prix ?", { exact: true })).toHaveCount(1);
  await expect(dialog.getByRole("link", { name: "https://lcinmobiliaria.com.mx" })).toHaveAttribute("rel", "noopener noreferrer");
  expect(await page.evaluate(() => (window as unknown as { unsafe?: boolean }).unsafe)).toBeUndefined();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole("button", { name: oliviaCopy.fr.open })).toBeFocused();
});

test("mobile layout stays above cookie and WhatsApp controls and respects reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const widget = page.locator('[data-engine="olivia-v3.6"]');
  await page.getByRole("button", { name: oliviaCopy.es.open }).click();
  const panel = page.getByRole("dialog");
  await expect(panel).toBeVisible();
  const box = await panel.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.y).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(390);
  const banner = await page.locator("#lc-cookie-banner").boundingBox();
  const widgetBox = await widget.boundingBox();
  if (banner) expect(widgetBox!.y + widgetBox!.height).toBeLessThanOrEqual(banner.y);
  expect(await panel.evaluate(el => getComputedStyle(el).animationName)).toBe("none");
  await mkdir(artifact, { recursive: true, mode: 0o700 });
  await page.screenshot({ path: artifact + "/mobile.png", fullPage: false });
  for (const viewport of [{ width: 320, height: 568 }, { width: 844, height: 390 }]) {
    await page.setViewportSize(viewport);
    await expect(panel).toBeVisible();
    const bounds = await panel.boundingBox();
    const contact = await panel.getByRole("link", { name: oliviaCopy.es.contact }).boundingBox();
    expect(bounds!.y).toBeGreaterThanOrEqual(0);
    expect(contact!.y + contact!.height).toBeLessThanOrEqual(bounds!.y + bounds!.height);
  }
});

test("live Olivia 3.6 answers from the current LC catalogue in seven languages", async ({ request, baseURL, page }) => {
  test.skip(process.env.OLIVIA_TEST_LIVE !== "1", "Opt in to real provider calls with OLIVIA_TEST_LIVE=1");
  const questions = {
    es: "¿Cuál es el precio, terreno y construcción de la casa en Jardines de San Mateo? Responde brevemente en español.",
    en: "What are the price, land area and construction area of the Jardines de San Mateo house? Answer briefly in English.",
    fr: "Quels sont le prix, la surface du terrain et la surface construite de la maison à Jardines de San Mateo ? Réponds brièvement en français.",
    it: "Quali sono il prezzo, la superficie del terreno e quella costruita della casa a Jardines de San Mateo? Rispondi brevemente in italiano.",
    de: "Wie hoch sind der Preis, die Grundstücksfläche und die Wohnfläche des Hauses in Jardines de San Mateo? Antworte kurz auf Deutsch.",
    pt: "Qual é o preço, a área do terreno e a área construída da casa em Jardines de San Mateo? Responda brevemente em português.",
    ru: "Каковы цена, площадь участка и площадь постройки дома в Jardines de San Mateo? Ответь кратко по-русски.",
  };
  const replies = [];
  const identity = await (await request.get("/api/olivia/session")).json();
  for (const language of siteLocales) {
    const response = await request.post("/api/olivia/chat", {
      headers: { Origin: baseURL!, "X-Olivia-Widget-Identity": identity.identity },
      data: { message: questions[language], language, consent: true, conversationId: randomUUID(), pagePath: language === "es" ? "/propiedades/casa-en-venta-san-mateo" : `/${language}/properties/casa-en-venta-san-mateo` },
      timeout: 65000,
    });
    expect(response.status(), await response.text()).toBe(200);
    const result = await response.json();
    expect(result).toMatchObject({ clientCode: "lcinmobiliaria", version: "3.6.0" });
    expect(result.model).toBeTruthy();
    expect(result.reply).toMatch(/448/);
    expect(result.reply).toMatch(/326/);
    expect(result.reply.replace(/[\s,.'’]/g, "")).toMatch(/7000000|7mill|7Million|7milh|7млн|7миллион/i);
    expect(result.reply).not.toMatch(/CUSI|Vialterna|Suites Mine/i);
    replies.push({ language, ...result });
  }
  await mkdir(artifact, { recursive: true, mode: 0o700 });
  await writeFile(artifact + "/live-replies.json", JSON.stringify(replies, null, 2), { mode: 0o600 });
  await page.goto("/fr");
  await page.getByRole("button", { name: oliviaCopy.fr.open }).click();
  await expect(page.getByRole("dialog")).toContainText(oliviaCopy.fr.online);
  await page.screenshot({ path: artifact + "/desktop.png", fullPage: false });
});
