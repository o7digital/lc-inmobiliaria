import test from "node:test";
import assert from "node:assert/strict";
import { pageMetadata } from "../src/lib/seo/metadata";
import { absoluteUrl, isPublicPage, languageAlternates, propertyPath, pagePaths, siteLocales, PageKey, localeFromPath, languagePath } from "../src/lib/seo/routes";
import { propertyMetadata, propertySchema, jsonLd } from "../src/lib/seo/property";
import { emptyProperty, publicProperty } from "../src/lib/studio/model";

const property = publicProperty("example", { ...emptyProperty(), title: "Casa en venta", slug: "casa-en-venta", area: 257, landArea: 256, bedrooms: 4, bathrooms: 2.5, price: 6100000, description: "<p>Casa con jardín y vigilancia.</p>" });
test("canonical routes and language alternates use the production domain", () => {
  assert.equal(propertyPath("casa-en-venta"), "/propiedades/casa-en-venta");
  assert.equal(propertyPath("house-for-sale", "en"), "/en/properties/house-for-sale");
  const meta = pageMetadata("contact", "en");
  assert.equal(meta.alternates?.canonical, absoluteUrl("/en/contact"));
  assert.equal(languageAlternates("properties")["es-MX"], absoluteUrl("/propiedades"));
  assert.equal(languageAlternates("properties")["x-default"], absoluteUrl("/propiedades"));
  assert.notEqual(pageMetadata("home").description, meta.description);
});
test("only actual public routes are eligible for indexing", () => {
  for (const path of ["/", "/propiedades", "/en/services", "/propiedades/casa-en-venta"]) assert.equal(isPublicPage(path), true, path);
  for (const path of ["/studio", "/test-seo", "/listing_01", "/home-five", "/dashboard/profile", "/api/studio/properties"]) assert.equal(isPublicPage(path), false, path);
});
test("property alternates preserve translated slugs and omit missing translations", () => {
  const variants = { es: property, en: { ...property, Slug: "house-for-sale", Title: "House for sale" } };
  const english = propertyMetadata(variants.en, "en", variants);
  assert.equal(english.alternates?.canonical, absoluteUrl("/en/properties/house-for-sale"));
  assert.equal(english.alternates?.languages?.["es-MX"], absoluteUrl("/propiedades/casa-en-venta"));
  const french = propertyMetadata(property, "fr", variants);
  assert.equal(french.alternates?.canonical, absoluteUrl("/propiedades/casa-en-venta"));
  assert.equal(french.alternates?.languages?.fr, undefined);
});
test("real estate data separates land, construction and bedrooms without fake availability", () => {
  const graph = propertySchema(property, "es")["@graph"][0] as any;
  assert.equal(graph["@type"], "RealEstateListing");
  assert.equal(graph.offers.price, 6100000);
  assert.equal(graph.offers.availability, undefined);
  assert.equal(graph.mainEntity.numberOfBedrooms, 4);
  assert.equal(graph.mainEntity.floorSize.value, 257);
  assert.equal(graph.mainEntity.additionalProperty.find((item: any) => item.name === "Terreno").value, 256);
  const land = publicProperty("land", { ...emptyProperty(), title: "Terreno", slug: "terreno", type: "terreno", landArea: 504 });
  const landGraph = propertySchema(land, "es")["@graph"][0] as any;
  assert.equal(landGraph.mainEntity["@type"], "Place");
  assert.equal(landGraph.mainEntity.floorSize, undefined);
  assert.equal(landGraph.mainEntity.numberOfBedrooms, undefined);
});
test("JSON-LD safely serializes CMS text containing a closing script tag", () => {
  const value = { name: '</script><img src=x onerror="bad()">' };
  const encoded = jsonLd(value);
  assert.doesNotMatch(encoded, /<\/script|<img/);
  assert.deepEqual(JSON.parse(encoded), value);
});

test("all public information pages have distinct SEO titles", () => {
  const titles = siteLocales.flatMap(locale => (Object.keys(pagePaths) as PageKey[]).map(page => (pageMetadata(page, locale).title as { absolute: string }).absolute));
  assert.equal(new Set(titles).size, titles.length);
});

test("all seven languages preserve the current page and property when switching", () => {
  assert.equal(siteLocales.length, 7);
  for (const locale of siteLocales) {
    for (const paths of Object.values(pagePaths)) {
      assert.equal(isPublicPage(paths[locale]), true);
      assert.equal(localeFromPath(paths[locale]), locale);
      for (const target of siteLocales) assert.equal(languagePath(paths[locale], target), paths[target]);
    }
    for (const target of siteLocales) {
      assert.equal(languagePath(propertyPath("casa-en-venta-san-mateo", locale), target), propertyPath("casa-en-venta-san-mateo", target));
    }
  }
  assert.equal(localeFromPath("/depot"), "es");
  assert.equal(localeFromPath("/products"), "es");
  assert.equal(languagePath("/studio", "ru"), "/ru");
});

test("Portuguese and Russian property metadata index translated content independently", () => {
  const variants = { es: property, pt: { ...property, Title: "Casa à venda", Descripcion: "<p>Casa com jardim.</p>" }, ru: { ...property, Title: "Дом на продажу", Descripcion: "<p>Дом с садом.</p>" } };
  for (const locale of ["pt", "ru"] as const) {
    const meta = propertyMetadata(variants[locale], locale, variants);
    assert.equal(meta.alternates?.canonical, absoluteUrl(propertyPath(property.Slug, locale)));
    assert.equal(meta.alternates?.languages?.[locale], absoluteUrl(propertyPath(property.Slug, locale)));
    assert.match(String(meta.description), locale === "pt" ? /jardim/ : /садом/);
    assert.equal(isPublicPage(propertyPath(property.Slug, locale)), true);
  }
});
