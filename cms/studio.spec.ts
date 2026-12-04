import { test, expect } from "@playwright/test";
import { readFile, mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { randomUUID } from "node:crypto";
const root = homedir() + "/.local/share/lc-inmobiliaria-studio";
let access: any,
  recordId = "studio-test-" + randomUUID(),
  fileId = "",
  textId = "",
  imageTextId = "";
test.beforeAll(async () => {
  if (process.env.STUDIO_ALLOW_CMS_TEST_WRITES !== "1")
    throw new Error(
      "These integration tests write temporary CMS content. Set STUDIO_ALLOW_CMS_TEST_WRITES=1 only against an isolated, pre-release CMS.",
    );
  access = JSON.parse(await readFile(root + "/access.json", "utf8"));
});
test.afterAll(async () => {
  for (const path of [
    "/items/lc_properties/" + recordId,
    ...(fileId ? ["/files/" + fileId] : []),
    ...(textId ? ["/items/lc_content/" + textId] : []),
    ...(imageTextId ? ["/items/lc_content/" + imageTextId] : []),
  ])
    await fetch(access.cmsUrl + path, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + access.adminToken },
    });
});
test("private access, draft/publish lifecycle, media and visual content work in Firefox", async ({
  page,
  request,
  baseURL,
}) => {
  const origin = baseURL!;
  expect((await request.get("/api/studio/properties")).status()).toBe(401);
  expect(
    (
      await request.post("/api/studio/login", {
        headers: { Origin: "https://other.invalid" },
        data: { email: access.email, password: access.password },
      })
    ).status(),
  ).toBe(403);
  await page.goto("/studio");
  await expect(
    page.getByRole("heading", { name: "Qué gusto verte." }),
  ).toBeVisible();
  await page.getByLabel("Correo electrónico").fill(access.email);
  await page.getByLabel("Contraseña", { exact: true }).fill(access.password);
  await page.getByRole("button", { name: "Entrar a mi Studio" }).click();
  await expect(
    page.getByRole("heading", { name: "Bienvenida a tu Studio." }),
  ).toBeVisible();
  const cookies = await page.context().cookies();
  expect(cookies.find((c) => c.name === "lc_studio")?.httpOnly).toBe(true);
  const api = page.context().request;
  const post = async (path: string, data: any) => {
    const r = await api.post("/api/studio/" + path, {
      headers: { Origin: origin },
      data,
    });
    expect(r.ok(), await r.text()).toBe(true);
    return r.json();
  };
  const original = await (await api.get("/api/directus/properties")).json();
  expect(original).toHaveLength(7);
  const records = await (await api.get("/api/studio/properties")).json(),
    p = {
      ...records[0].draft.es,
      title: "Prueba privada Studio",
      slug: recordId,
    };
  let r = await post("properties", {
    id: recordId,
    revision: 0,
    locale: "es",
    action: "save",
    property: p,
  });
  expect(
    (await api.get("/api/directus/properties?id=" + recordId)).status(),
  ).toBe(404);
  const stale = await api.post("/api/studio/properties", {
    headers: { Origin: origin },
    data: {
      id: recordId,
      revision: 0,
      locale: "es",
      action: "save",
      property: p,
    },
  });
  expect(stale.status()).toBe(409);
  r = await post("properties", {
    id: recordId,
    revision: r.revision,
    locale: "es",
    action: "publish",
    property: p,
  });
  expect(
    (await (await api.get("/api/directus/properties?id=" + recordId)).json())
      .Title,
  ).toBe(p.title);
  r = await post("properties", {
    id: recordId,
    revision: r.revision,
    locale: "es",
    action: "save",
    property: { ...p, title: "Cambio en borrador" },
  });
  expect(
    (await (await api.get("/api/directus/properties?id=" + recordId)).json())
      .Title,
  ).toBe(p.title);
  await post("properties", {
    id: recordId,
    revision: r.revision,
    locale: "es",
    action: "unpublish",
  });
  expect(
    (await api.get("/api/directus/properties?id=" + recordId)).status(),
  ).toBe(404);
  const upload = await api.post("/api/studio-upload", {
    headers: { Origin: origin },
    multipart: {
      file: {
        name: "studio-verification.png",
        mimeType: "image/png",
        buffer: Buffer.from(
          "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==",
          "base64",
        ),
      },
    },
  });
  expect(upload.ok(), await upload.text()).toBe(true);
  fileId = (await upload.json()).id;
  expect((await api.get("/api/studio-media/" + fileId)).status()).toBe(200);
  const invalid = await api.post("/api/studio-upload", {
    headers: { Origin: origin },
    multipart: {
      file: {
        name: "bad.png",
        mimeType: "image/png",
        buffer: Buffer.from("<script>bad</script>"),
      },
    },
  });
  expect(invalid.status()).toBe(400);
  await page
    .getByRole("button", { name: "Editor visual", exact: true })
    .click();
  const iframe = page.frameLocator("iframe");
  await expect(page.locator(".lc-field-list button").first()).toBeVisible({
    timeout: 30000,
  });
  await expect(
    iframe.locator('[data-cms-key="home.hero.title"]'),
  ).toBeVisible();
  await iframe.locator('[data-cms-key="home.hero.title"]').click();
  const rich = page.getByRole("textbox", { name: "Texto con formato" });
  await rich.fill("LC STUDIO VERIFICACIÓN");
  await page
    .getByRole("button", { name: "Guardar borrador", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Borrador guardado");
  const textRows = await (await api.get("/api/studio/content")).json(),
    row = textRows.find(
      (t: any) => t.key === "home.hero.title" && t.locale === "es",
    );
  textId = row.id;
  expect(row.published).toBeNull();
  expect(await (await api.get("/")).text()).not.toContain(
    "LC STUDIO VERIFICACIÓN",
  );
  await page.getByRole("button", { name: "Publicar texto" }).click();
  await expect(page.getByRole("status")).toContainText("Texto publicado");
  await expect
    .poll(async () => await (await api.get("/")).text())
    .toContain("LC STUDIO VERIFICACIÓN");
  const updated = (await (await api.get("/api/studio/content")).json()).find(
    (t: any) => t.id === textId,
  );
  await post("content", {
    key: "home.hero.title",
    locale: "es",
    value: "",
    revision: updated.revision,
    action: "reset",
  });
  const imageKey = "BLockFeatureFour.image-2";
  const imageRow = await post("content", {
    key: imageKey,
    locale: "es",
    value: "/api/studio-media/" + p.image,
    revision: 0,
    action: "publish",
  });
  imageTextId = imageRow.id;
  await expect
    .poll(async () => await (await api.get("/")).text(), { timeout: 30000 })
    .toContain(p.image);
  const publicPreview = await page.context().newPage();
  await publicPreview.goto("/");
  const replacement = publicPreview.locator(
    'img[data-cms-image="BLockFeatureFour.image-2"]',
  );
  await expect(replacement).toHaveAttribute("src", new RegExp(p.image));
  await expect(replacement).toHaveAttribute("width", /^[1-9][0-9]*$/);
  await publicPreview.close();
  await post("content", {
    key: imageKey,
    locale: "es",
    value: "",
    revision: imageRow.revision,
    action: "reset",
  });
  await page
    .getByRole("combobox", { name: "Página", exact: true })
    .selectOption("/contact");
  await expect(
    iframe.locator('[data-cms-key="contact.heading"]'),
  ).toBeVisible();
  await page.getByRole("button", { name: "Propiedades", exact: true }).click();
  await expect(page.locator(".lc-property-card")).toHaveCount(8);
  await page
    .getByRole("button", { name: /Se vende Departamento|Casa Venta/ })
    .first()
    .click();
  await expect(page.getByLabel("Título", { exact: true })).toBeVisible();
  await page.waitForFunction(
    () =>
      Array.from(
        document.querySelectorAll<HTMLImageElement>(".lc-gallery img"),
      ).every((image) => image.complete && image.naturalWidth > 0),
    undefined,
    { timeout: 30000 },
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await mkdir(root + "/verification", { recursive: true });
  await page.screenshot({
    path: root + "/verification/property-editor.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect
    .poll(
      async () =>
        await page
          .locator(".lc-sidebar")
          .evaluate((el) => el.getBoundingClientRect().right),
    )
    .toBeLessThanOrEqual(0);
  await page.screenshot({
    path: root + "/verification/property-mobile.png",
    fullPage: true,
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await page.getByRole("button", { name: "Mi espacio", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Bienvenida a tu Studio." }),
  ).toBeVisible();
});
