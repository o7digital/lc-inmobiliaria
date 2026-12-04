import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { createHash, randomUUID } from "node:crypto";
import deployment from "./deployment.json" with { type: "json" };

const root = homedir() + "/.local/share/lc-inmobiliaria-studio";
const access = JSON.parse(await readFile(root + "/access.json", "utf8"));
if (!access.cmsUrl || !access.cmsUrl.endsWith(".up.railway.app"))
  throw Error("Configure the dedicated LC CMS URL first.");
async function api(path, method = "GET", body) {
  const response = await fetch(access.cmsUrl + path, {
    method,
    headers: {
      Authorization: "Bearer " + access.adminToken,
      ...(body && !(body instanceof FormData)
        ? { "Content-Type": "application/json" }
        : {}),
    },
    ...(body
      ? { body: body instanceof FormData ? body : JSON.stringify(body) }
      : {}),
    signal: AbortSignal.timeout(90000),
  });
  const data = response.status === 204 ? {} : await response.json();
  if (!response.ok)
    throw Error(
      `${method} ${path}: ${response.status} ${JSON.stringify(data.errors)}`,
    );
  return data.data;
}
const field = (name, type = "string", extra = {}) => ({
  field: name,
  type,
  schema: {
    is_nullable: true,
    ...(type === "string" ? { max_length: 200 } : {}),
    ...extra,
  },
  meta: { interface: type === "json" ? "input-code" : "input" },
});
const existing = await api("/collections");
for (const name of ["lc_properties", "lc_content"])
  if (!existing.some((c) => c.collection === name))
    await api("/collections", "POST", {
      collection: name,
      schema: {},
      meta: { icon: name === "lc_properties" ? "home" : "article" },
      fields: [
        field("id", "string", { is_primary_key: true, is_nullable: false }),
        ...(name === "lc_properties"
          ? [field("draft", "json"), field("published", "json")]
          : [
              field("key"),
              field("locale"),
              field("draft", "text"),
              field("published", "text"),
            ]),
        field("revision", "integer", { default_value: 1 }),
      ],
    });
await api("/settings", "PATCH", {
  project_name: "LC Inmobiliaria Studio",
  project_color: "#1879b5",
  default_language: "es-ES",
});
let roles = await api("/roles?limit=-1");
let role = roles.find((r) => r.name === "LC Website read");
if (!role)
  role = await api("/roles", "POST", {
    name: "LC Website read",
    icon: "visibility",
  });
let policies = await api("/policies?limit=-1"),
  policy = policies.find((p) => p.name === "LC Website read");
if (!policy)
  policy = await api("/policies", "POST", {
    name: "LC Website read",
    icon: "visibility",
    admin_access: false,
    app_access: false,
  });
const permissions = await api("/permissions?limit=-1");
for (const collection of ["lc_properties", "lc_content", "directus_files"])
  if (
    !permissions.some(
      (p) =>
        p.policy === policy.id &&
        p.collection === collection &&
        p.action === "read",
    )
  )
    await api("/permissions", "POST", {
      policy: policy.id,
      collection,
      action: "read",
      permissions: {},
      fields: ["*"],
    });
const links = await api("/access?limit=-1");
if (!links.some((l) => l.role === role.id && l.policy === policy.id))
  await api("/access", "POST", { role: role.id, policy: policy.id });
const users = await api("/users?limit=-1");
let reader = users.find(
  (u) => u.email === "website-read@lcinmobiliaria.com.mx",
);
if (!reader)
  await api("/users", "POST", {
    email: "website-read@lcinmobiliaria.com.mx",
    first_name: "Website read",
    role: role.id,
    token: access.readToken,
    status: "active",
    password: randomUUID() + randomUUID(),
  });

const env = Object.fromEntries(
  (await readFile(".env.local", "utf8"))
    .split("\n")
    .filter((l) => l.includes("=") && !l.startsWith("#"))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i), l.slice(i + 1).replace(/^"|"$/g, "")];
    }),
);
const token =
  env.DATOCMS_API_TOKEN ||
  env.DATOSCMS_API_TOKEN ||
  env.DATOCMS_READ_ONLY_TOKEN;
async function dato(query, variables) {
  const r = await fetch("https://graphql.datocms.com/", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(60000),
  });
  const j = await r.json();
  if (!r.ok || j.errors) throw Error(JSON.stringify(j.errors));
  return j.data;
}
const fields =
  "id title titleSlug adress city state country price bedrooms bathrooms parkingspaces featured description amenities mainImage { url alt } gallery { url alt }";
const site = await dato("{ _site { locales } _allPropertiesMeta { count } }");
const source = { exportedAt: new Date().toISOString(), site, locales: {} };
for (const locale of site._site.locales) {
  const rows = [];
  for (let skip = 0; ; skip += 100) {
    const data = await dato(
      `query Export($locale:SiteLocale!,$skip:IntType!){allProperties(locale:$locale,first:100,skip:$skip){${fields}}}`,
      { locale, skip },
    );
    rows.push(...data.allProperties);
    if (data.allProperties.length < 100) break;
  }
  source.locales[locale] = rows;
}
await writeFile(
  root + "/dato-export-" + new Date().toISOString().slice(0, 10) + ".json",
  JSON.stringify(source, null, 2),
  { mode: 0o600 },
);
await mkdir(root + "/media", { recursive: true, mode: 0o700 });
const stableId = (url) => {
  const x = createHash("sha256")
    .update("lc:" + url)
    .digest("hex");
  return `${x.slice(0, 8)}-${x.slice(8, 12)}-4${x.slice(13, 16)}-a${x.slice(17, 20)}-${x.slice(20, 32)}`;
};
const files = await api("/files?limit=-1&fields=id,filesize");
const known = new Set(files.map((f) => f.id));
const assetUrls = [
  ...new Set(
    Object.values(source.locales)
      .flat()
      .flatMap((p) => [p.mainImage, ...(p.gallery || [])])
      .filter(Boolean)
      .map((a) => a.url),
  ),
];
let next = 0,
  uploaded = 0;
await Promise.all(
  Array.from({ length: 3 }, async () => {
    while (next < assetUrls.length) {
      const url = assetUrls[next++],
        id = stableId(url);
      if (known.has(id)) continue;
      const r = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (!r.ok) throw Error("Asset download failed");
      const bytes = Buffer.from(await r.arrayBuffer());
      await writeFile(root + "/media/" + id, bytes, { mode: 0o600 });
      const form = new FormData();
      form.set("id", id);
      form.set(
        "title",
        decodeURIComponent(new URL(url).pathname.split("/").pop()),
      );
      form.set(
        "file",
        new Blob([bytes], { type: r.headers.get("content-type") }),
        new URL(url).pathname.split("/").pop(),
      );
      await api("/files", "POST", form);
      uploaded++;
      if (uploaded % 20 === 0) console.log("Copied images:", uploaded);
    }
  }),
);
const previous = new Set(
  (await api("/items/lc_properties?fields=id&limit=-1")).map((p) => p.id),
);
const normalize = (s) =>
  (s || "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
const records = new Map();
for (const [locale, rows] of Object.entries(source.locales))
  for (const p of rows) {
    const n = normalize(p.title + " " + p.description);
    let record = records.get(p.id);
    if (!record) {
      record = { id: p.id, draft: {}, published: {}, revision: 1 };
      records.set(p.id, record);
    }
    const property = {
      title: p.title || "",
      slug:
        p.titleSlug ||
        normalize(p.title)
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      address: p.adress || "",
      city: p.city || "",
      state: p.state || "",
      country: p.country || "México",
      price: p.price || 0,
      currency: "MXN",
      bedrooms: p.bedrooms || 0,
      bathrooms: p.bathrooms || 0,
      parking: p.parkingspaces || 0,
      area: 0,
      operation: /renta|rent/.test(n) ? "renta" : "venta",
      type: /departamento|depto|aparta/.test(n)
        ? "departamento"
        : /casa|house|hogar/.test(n)
          ? "casa"
          : /oficina|office/.test(n)
            ? "oficina"
            : /terreno|lote|lot/.test(n)
              ? "terreno"
              : /bodega|industrial/.test(n)
                ? "industrial"
                : /villa/.test(n)
                  ? "villa"
                  : "casa",
      featured: !!p.featured,
      description: p.description || "",
      amenities: Array.isArray(p.amenities)
        ? p.amenities
        : String(p.amenities || "")
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
      image: p.mainImage ? stableId(p.mainImage.url) : "",
      gallery: (p.gallery || []).map((a) => stableId(a.url)),
    };
    record.draft[locale] = property;
    record.published[locale] = property;
  }
for (const record of records.values())
  if (!previous.has(record.id))
    await api("/items/lc_properties", "POST", record);
const result = {
  properties: records.size,
  locales: Object.keys(source.locales),
  images: assetUrls.length,
  uploaded,
  exportedAt: source.exportedAt,
};
await writeFile(
  root + "/migration-report.json",
  JSON.stringify(result, null, 2),
);
console.log(JSON.stringify(result));
