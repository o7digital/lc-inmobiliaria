import test from "node:test";
import assert from "node:assert/strict";
import {
  cleanHtml,
  emptyProperty,
  localized,
  publicProperty,
  validateProperty,
} from "../src/lib/studio/model";
test("rich text strips scripts, event handlers, unsafe links and embedded media", () => {
  const html = cleanHtml(
    '<p onclick="alert(1)"><strong>Casa</strong><script>alert(1)</script><img src=x onerror=alert(1)><a href="javascript:alert(1)">enlace</a></p>',
  );
  assert.match(html, /<strong>Casa<\/strong>/);
  assert.doesNotMatch(html, /script|onclick|onerror|<img|javascript/);
});
test("property validation rejects invalid numbers, URLs and arbitrary media sources", () => {
  const p = {
    ...emptyProperty(),
    title: "Casa en venta",
    slug: "casa-en-venta",
  };
  assert.equal(validateProperty(p).title, p.title);
  for (const changed of [
    { price: -1 },
    { landArea: -1 },
    { price: Infinity },
    { slug: "../api" },
    { image: "https://example.com/image.jpg" },
    { gallery: ["../private"] },
    { operation: "unknown" },
  ])
    assert.throws(() => validateProperty({ ...p, ...changed }));
});
test("public mapping retains legacy IDs, slugs, currencies and ordered photos without drafts", () => {
  const p = {
    ...emptyProperty(),
    title: "Casa",
    slug: "casa",
    currency: "USD",
    image: "12345678-1234-4123-a123-123456789012",
    gallery: ["12345678-1234-4123-a123-123456789013"],
  };
  const result = publicProperty("dato-id", p);
  assert.equal(result.id, "dato-id");
  assert.equal(result.Slug, "casa");
  assert.deepEqual(result.Currency, ["USD"]);
  assert.equal(
    result.images[0].directus_files_id.id,
    "/api/studio-media/" + p.gallery[0],
  );
  assert.equal(
    localized(
      {
        id: "dato-id",
        draft: { es: { ...p, title: "Private draft" } },
        published: { es: p },
        revision: 1,
      },
      "fr",
    )?.title,
    "Casa",
  );
  assert.equal(
    localized(
      { id: "draft-only", draft: { es: p }, published: null, revision: 1 },
      "es",
    ),
    undefined,
  );
});

test("public descriptions preserve formatting and remove executable HTML", () => {
  const property = {
    ...emptyProperty(),
    description: '<p><strong>Casa</strong></p><script>bad()</script><a href="javascript:bad()">Contacto</a>',
  };
  const mapped = publicProperty("description-check", property);
  assert.match(mapped.Descripcion, /<p><strong>Casa<\/strong><\/p>/);
  assert.doesNotMatch(mapped.Descripcion, /script|javascript|bad\(/);
});

test("land dimensions remain distinct from built dimensions", () => {
  const p = { ...emptyProperty(), area: 0, landArea: 504 };
  const result = publicProperty("land-check", p);
  assert.equal(result.Area, 504);
  assert.equal(result.Land_area, 504);
  assert.equal(result.Construccion_area, 0);
});
