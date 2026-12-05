"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  emptyProperty,
  Locale,
  locales,
  Property,
  PropertyRecord,
} from "@/lib/studio/model";
import RichEditor from "./RichEditor";
import "./studio.css";

type TextRecord = {
  id: string;
  key: string;
  locale: Locale;
  draft: string | null;
  published: string | null;
  revision: number;
};
type Media = { id: string; title: string };
type Field = { key: string; html: string; kind?: "text" | "image" };
const languageNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  fr: "Français",
  it: "Italiano",
  de: "Deutsch",
};
const pages = [
  ["", "Inicio"],
  ["/quienes-somos", "Quiénes somos"],
  ["/servicios", "Servicios"],
  ["/consultoria", "Consultoría"],
  ["/contact", "Contacto"],
];
const localizedPages: Record<string, string> = {
  "/quienes-somos": "/about-us",
  "/servicios": "/services",
  "/consultoria": "/consulting",
  "/contact": "/contact",
};
async function api(path: string, body?: unknown) {
  const response = await fetch("/api/studio/" + path, {
    method: body ? "POST" : "GET",
    headers: body ? { "Content-Type": "application/json" } : {},
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await response.json();
  if (!response.ok)
    throw new Error(data.error || "No se pudo completar la operación.");
  return data;
}
const mediaUrl = (id: string) => "/api/studio-media/" + id;
function strip(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function Studio() {
  const [user, setUser] = useState<{ name: string } | null>(null),
    [checking, setChecking] = useState(true),
    [view, setView] = useState("home");
  const [records, setRecords] = useState<PropertyRecord[]>([]),
    [texts, setTexts] = useState<TextRecord[]>([]),
    [media, setMedia] = useState<Media[]>([]);
  const [locale, setLocale] = useState<Locale>("es"),
    [search, setSearch] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [menu, setMenu] = useState(false);
  const [record, setRecord] = useState<PropertyRecord | null>(null),
    [property, setProperty] = useState<Property>(emptyProperty),
    [dirty, setDirty] = useState(false),
    [uploading, setUploading] = useState(false);
  const [page, setPage] = useState(""),
    [mobile, setMobile] = useState(false),
    [fields, setFields] = useState<Field[]>([]),
    [selected, setSelected] = useState<Field | null>(null),
    [value, setValue] = useState(""),
    [frameVersion, setFrameVersion] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null),
    fileInput = useRef<HTMLInputElement>(null),
    uploadMode = useRef<"main" | "gallery">("main");
  const previewPath =
    (locale === "es"
      ? page || "/"
      : "/" + locale + (localizedPages[page] || "")) +
    "?studio-preview=1&v=" +
    frameVersion;
  const refresh = useCallback(async () => {
    const [r, t, m] = await Promise.all([
      api("properties"),
      api("content"),
      api("media"),
    ]);
    setRecords(r);
    setTexts(t);
    setMedia(m);
  }, []);
  useEffect(() => {
    api("session")
      .then(async (u) => {
        setUser(u);
        await refresh();
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, [refresh]);
  useEffect(() => {
    if (!dirty) return;
    const guard = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", guard);
    return () => window.removeEventListener("beforeunload", guard);
  }, [dirty]);
  useEffect(() => {
    const receive = (e: MessageEvent) => {
      if (
        e.origin !== location.origin ||
        e.source !== frame.current?.contentWindow
      )
        return;
      if (e.data?.type === "lc-ready") {
        setFields(e.data.fields);
        setSelected(null);
        setDirty(false);
      }
      if (e.data?.type === "lc-select") {
        if (dirty && !confirm("Hay cambios sin guardar. ¿Descartarlos?"))
          return;
        const field = e.data as Field;
        const existing = texts.find(
          (t) => t.locale === locale && t.key === field.key,
        );
        setSelected(field);
        setValue(existing?.draft ?? field.html);
        setDirty(false);
      }
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [texts, locale, dirty]);
  async function run(work: () => Promise<void>) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await work();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  function leave() {
    if (dirty && !confirm("Hay cambios sin guardar. ¿Descartarlos?"))
      return false;
    setDirty(false);
    return true;
  }
  function navigate(v: string) {
    if (!leave()) return;
    setView(v);
    setRecord(null);
    setSelected(null);
    setMenu(false);
    setError("");
    setNotice("");
    setSearch("");
  }
  function edit(r?: PropertyRecord) {
    if (!leave()) return;
    const next = r || { id: "", draft: {}, published: null, revision: 0 };
    setRecord(next);
    setProperty({
      ...emptyProperty(),
      ...(next.draft[locale] ||
        next.draft.es ||
        Object.values(next.draft)[0] ||
        {}),
    });
    setView("edit");
    setError("");
    setNotice("");
  }
  function update(key: keyof Property, v: unknown) {
    setProperty((p) => ({ ...p, [key]: v }));
    setDirty(true);
  }
  async function saveProperty(action: string) {
    await run(async () => {
      const next = await api("properties", {
        id: record?.id || undefined,
        revision: record?.revision || 0,
        locale,
        property,
        action,
      });
      setRecord(next);
      setDirty(false);
      await refresh();
      setNotice(
        action === "publish"
          ? "Propiedad publicada. Ya está disponible en el sitio."
          : action === "unpublish"
            ? "Propiedad retirada del sitio. El borrador se conserva."
            : "Borrador guardado.",
      );
    });
  }
  async function saveText(action: string) {
    if (!selected) return;
    await run(async () => {
      const previous = texts.find(
        (t) => t.locale === locale && t.key === selected.key,
      );
      await api("content", {
        key: selected.key,
        locale,
        value,
        revision: previous?.revision || 0,
        action,
      });
      await refresh();
      setDirty(false);
      setNotice(
        action === "publish"
          ? "Texto publicado en el sitio."
          : "Borrador guardado.",
      );
      if (action === "publish" || action === "reset")
        setFrameVersion((v) => v + 1);
    });
  }
  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    setError("");
    try {
      for (const file of Array.from(files)) {
        const form = new FormData();
        form.set("file", file);
        const response = await fetch("/api/studio-upload", {
            method: "POST",
            body: form,
          }),
          data = await response.json();
        if (!response.ok) throw Error(data.error);
        setMedia((m) => [data, ...m]);
        if (view === "content" && selected?.kind === "image")
          changeText("/api/studio-media/" + data.id);
        if (view === "edit") {
          if (uploadMode.current === "main")
            setProperty((p) => ({ ...p, image: data.id }));
          else setProperty((p) => ({ ...p, gallery: [...p.gallery, data.id] }));
          setDirty(true);
        }
      }
      setNotice("Imágenes guardadas en la biblioteca.");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  }
  function selectText(f: Field) {
    if (!leave()) return;
    const t = texts.find((t) => t.locale === locale && t.key === f.key);
    setSelected(f);
    setValue(t?.draft ?? f.html);
  }
  function changeText(html: string) {
    setValue(html);
    setDirty(true);
    frame.current?.contentWindow?.postMessage(
      { type: "lc-preview", key: selected?.key, html },
      location.origin,
    );
  }
  const publishedCount = records.filter(
    (r) => r.published && Object.keys(r.published).length,
  ).length;
  const filtered = records.filter((r) =>
    Object.values(r.draft).some((p) =>
      strip(p?.title + " " + p?.city)
        .toLowerCase()
        .includes(search.toLowerCase()),
    ),
  );
  const money = (p: Property) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: p.currency || "MXN",
      maximumFractionDigits: 0,
    }).format(p.price || 0);
  if (checking)
    return <div className="lc-studio lc-loading">Preparando tu Studio…</div>;
  if (!user)
    return (
      <div className="lc-studio lc-login">
        <div className="lc-login-story">
          <a href="/" className="lc-wordmark">
            <span>LC</span> INMOBILIARIA
          </a>
          <div>
            <span className="lc-eyebrow">TU ESPACIO DE TRABAJO</span>
            <h1>
              Tu portafolio.
              <br />
              Tu contenido.
              <br />
              <em>Todo en un lugar.</em>
            </h1>
            <p>
              Un espacio para presentar cada propiedad con el cuidado que
              merece.
            </p>
          </div>
          <small>LC Inmobiliaria Studio · Administración privada</small>
        </div>
        <div className="lc-login-form">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              void run(async () => {
                const u = await api("login", {
                  email: f.get("email"),
                  password: f.get("password"),
                });
                setUser(u);
                await refresh();
              });
            }}
          >
            <span className="lc-eyebrow">BIENVENIDA AL STUDIO</span>
            <h2>Qué gusto verte.</h2>
            <p>Entra para administrar tus propiedades y tu sitio.</p>
            <label>
              Correo electrónico
              <input
                name="email"
                type="email"
                autoComplete="username"
                required
              />
            </label>
            <label>
              Contraseña
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
            </label>
            {error && (
              <p role="alert" className="lc-error">
                {error}
              </p>
            )}
            <button className="lc-button lc-primary" disabled={busy}>
              {busy ? "Entrando…" : "Entrar a mi Studio"}
            </button>
            <a href="/">Visitar el sitio</a>
          </form>
        </div>
      </div>
    );
  return (
    <div className="lc-studio lc-shell">
      <aside className={menu ? "lc-sidebar open" : "lc-sidebar"}>
        <a href="/studio" className="lc-wordmark">
          <span>LC</span> INMOBILIARIA<small>STUDIO · ESPACIO PRIVADO</small>
        </a>
        <span className="lc-nav-label">MI SITIO</span>
        <nav aria-label="Studio">
          {[
            ["home", "◫", "Mi espacio"],
            ["properties", "⌂", "Propiedades"],
            ["content", "▤", "Editor visual"],
            ["media", "▧", "Biblioteca"],
            ["guide", "?", "Guía de uso"],
            ["account", "○", "Mi cuenta"],
          ].map(([id, icon, label]) => (
            <button
              key={id}
              className={
                view === id || (id === "properties" && view === "edit")
                  ? "active"
                  : ""
              }
              onClick={() => navigate(id)}
            >
              <span aria-hidden="true">{icon}</span>
              {label}
            </button>
          ))}
        </nav>
        <div className="lc-sidebar-bottom">
          <a href="/" target="_blank" rel="noopener noreferrer">
            Visitar mi sitio
          </a>
          <button
            onClick={() => {
              if (leave())
                void run(async () => {
                  await api("logout", {});
                  setUser(null);
                });
            }}
          >
            Cerrar sesión
          </button>
          <small>
            LC Inmobiliaria
            <br />
            Un espacio para hacer crecer tu negocio.
          </small>
        </div>
      </aside>
      <div className="lc-workspace">
        <header className="lc-topbar">
          <button
            className="lc-menu"
            aria-label="Abrir menú"
            onClick={() => setMenu(!menu)}
          >
            ☰
          </button>
          <div>
            LC Studio <span>/</span>{" "}
            <strong>
              {view === "edit"
                ? "Editar propiedad"
                : (
                    {
                      home: "Mi espacio",
                      properties: "Propiedades",
                      content: "Editor visual",
                      media: "Biblioteca",
                      guide: "Guía de uso",
                      account: "Mi cuenta",
                    } as Record<string, string>
                  )[view]}
            </strong>
          </div>
          <select
            aria-label="Idioma del contenido"
            disabled={busy || uploading}
            value={locale}
            onChange={(e) => {
              if (leave()) {
                const l = e.target.value as Locale;
                setLocale(l);
                setSelected(null);
                setFields([]);
                if (record)
                  setProperty({
                    ...emptyProperty(),
                    ...(record.draft[l] || record.draft.es || {}),
                  });
              }
            }}
          >
            {locales.map((l) => (
              <option key={l} value={l}>
                {languageNames[l]}
              </option>
            ))}
          </select>
          <span className="lc-avatar">{user.name[0]?.toUpperCase()}</span>
        </header>
        <main
          className={view === "content" ? "lc-main lc-main-wide" : "lc-main"}
        >
          {error && (
            <div className="lc-alert lc-error" role="alert">
              {error}
            </div>
          )}
          {notice && (
            <div className="lc-alert lc-success" role="status">
              {notice}
            </div>
          )}
          {view === "home" && (
            <>
              <div className="lc-page-head">
                <div>
                  <span className="lc-eyebrow">TU NEGOCIO, A TU MANERA</span>
                  <h1>Bienvenida a tu Studio.</h1>
                  <p>Cuida tus propiedades y mantén tu sitio al día.</p>
                </div>
                <button className="lc-button lc-primary" onClick={() => edit()}>
                  + Nueva propiedad
                </button>
              </div>
              <div className="lc-stats">
                {[
                  [records.length, "Propiedades en tu portafolio"],
                  [publishedCount, "Publicadas en el sitio"],
                  [records.length - publishedCount, "En borrador"],
                ].map(([n, label]) => (
                  <div key={label}>
                    <strong>{n}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <div className="lc-home-grid">
                <section className="lc-panel lc-welcome">
                  <span className="lc-eyebrow">DA VIDA A TU PORTAFOLIO</span>
                  <h2>
                    Cada propiedad
                    <br />
                    tiene una historia.
                  </h2>
                  <p>
                    Agrega fotos, escribe su descripción y publica cuando esté
                    lista. Los cambios se reflejan en tu sitio al instante.
                  </p>
                  <button
                    className="lc-button lc-primary"
                    onClick={() => navigate("properties")}
                  >
                    Administrar propiedades
                  </button>
                </section>
                <section className="lc-panel">
                  <span className="lc-eyebrow">
                    TU SITIO, SIEMPRE ACTUALIZADO
                  </span>
                  <h2>Edita sobre la página.</h2>
                  <p>
                    Selecciona un texto en el sitio, dale formato y revisa cómo
                    quedará antes de publicarlo.
                  </p>
                  <button
                    className="lc-button"
                    onClick={() => navigate("content")}
                  >
                    Abrir editor visual
                  </button>
                  <hr />
                  <p className="lc-small">
                    Los borradores son privados. Tú decides cuándo publicar cada
                    cambio.
                  </p>
                </section>
              </div>
              <div className="lc-section-head">
                <h2>Tu portafolio</h2>
                <button
                  className="lc-text-button"
                  onClick={() => navigate("properties")}
                >
                  Ver todas
                </button>
              </div>
              <div className="lc-cards">
                {records.slice(0, 3).map((r) => {
                  const p =
                    r.draft[locale] || r.draft.es || Object.values(r.draft)[0];
                  return p ? (
                    <button
                      className="lc-property-card"
                      key={r.id}
                      onClick={() => edit(r)}
                    >
                      {p.image ? (
                        <img src={mediaUrl(p.image)} alt="" />
                      ) : (
                        <div className="lc-photo-placeholder">Sin foto</div>
                      )}
                      <div>
                        <span
                          className={
                            "lc-badge " + (r.published ? "published" : "")
                          }
                        >
                          {r.published ? "Publicada" : "Borrador"}
                        </span>
                        <h3>{p.title}</h3>
                        <p>{p.city}</p>
                        <strong>{money(p)}</strong>
                      </div>
                    </button>
                  ) : null;
                })}
              </div>
            </>
          )}
          {view === "properties" && (
            <>
              <div className="lc-page-head">
                <div>
                  <span className="lc-eyebrow">TU PORTAFOLIO</span>
                  <h1>Propiedades</h1>
                  <p>Presenta los espacios que tus clientes buscan.</p>
                </div>
                <button className="lc-button lc-primary" onClick={() => edit()}>
                  + Nueva propiedad
                </button>
              </div>
              <input
                className="lc-search"
                aria-label="Buscar propiedades"
                placeholder="Buscar por título o ciudad…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="lc-cards">
                {filtered.map((r) => {
                  const p =
                    r.draft[locale] || r.draft.es || Object.values(r.draft)[0];
                  return p ? (
                    <button
                      className="lc-property-card"
                      key={r.id}
                      onClick={() => edit(r)}
                    >
                      {p.image ? (
                        <img src={mediaUrl(p.image)} alt={p.title} />
                      ) : (
                        <div className="lc-photo-placeholder">
                          Agrega una foto
                        </div>
                      )}
                      <div>
                        <span
                          className={
                            "lc-badge " + (r.published ? "published" : "")
                          }
                        >
                          {r.published ? "Publicada" : "Borrador"}
                        </span>
                        <h3>{p.title}</h3>
                        <p>{[p.city, p.state].filter(Boolean).join(", ")}</p>
                        <strong>{money(p)}</strong>
                        <small>
                          {p.bedrooms} recámaras · {p.bathrooms} baños ·{" "}
                          {p.operation === "renta" ? "En renta" : "En venta"}
                        </small>
                      </div>
                    </button>
                  ) : null;
                })}
              </div>
              {!filtered.length && (
                <div className="lc-empty">
                  <h2>
                    {search
                      ? "No encontramos propiedades."
                      : "Tu próxima propiedad empieza aquí."}
                  </h2>
                  <p>
                    {search
                      ? "Prueba con otro título o ciudad."
                      : "Agrega una ficha con fotos, precio y descripción."}
                  </p>
                </div>
              )}
            </>
          )}
          {view === "edit" && record && (
            <>
              <div className="lc-page-head">
                <div>
                  <button
                    className="lc-text-button"
                    onClick={() => navigate("properties")}
                  >
                    Volver a propiedades
                  </button>
                  <h1>{record.id ? "Editar propiedad" : "Nueva propiedad"}</h1>
                  <p>
                    {languageNames[locale]} ·{" "}
                    {dirty
                      ? "Cambios sin guardar"
                      : record.published
                        ? "Disponible en el sitio"
                        : "Borrador privado"}
                  </p>
                </div>
                <div className="lc-actions">
                  <button
                    className="lc-button"
                    disabled={busy || uploading}
                    onClick={() => saveProperty("save")}
                  >
                    Guardar borrador
                  </button>
                  <button
                    className="lc-button lc-primary"
                    disabled={busy || uploading}
                    onClick={() => saveProperty("publish")}
                  >
                    {busy ? "Guardando…" : "Publicar propiedad"}
                  </button>
                </div>
              </div>
              <div className="lc-editor-grid">
                <div>
                  <section className="lc-panel">
                    <h2>Lo esencial</h2>
                    <label>
                      Título
                      <input
                        value={property.title}
                        maxLength={200}
                        onChange={(e) => {
                          update("title", e.target.value);
                          if (!record.id)
                            update(
                              "slug",
                              e.target.value
                                .normalize("NFD")
                                .replace(/\p{Diacritic}/gu, "")
                                .toLowerCase()
                                .replace(/[^a-z0-9]+/g, "-")
                                .replace(/^-|-$/g, ""),
                            );
                        }}
                      />
                    </label>
                    <label>
                      URL de la propiedad
                      <input
                        value={property.slug}
                        onChange={(e) => update("slug", e.target.value)}
                      />
                    </label>
                    <div className="lc-form-grid">
                      <label>
                        Operación
                        <select
                          value={property.operation}
                          onChange={(e) => update("operation", e.target.value)}
                        >
                          <option value="venta">Venta</option>
                          <option value="renta">Renta</option>
                        </select>
                      </label>
                      <label>
                        Tipo
                        <select
                          value={property.type}
                          onChange={(e) => update("type", e.target.value)}
                        >
                          {[
                            ["casa", "Casa"],
                            ["departamento", "Departamento"],
                            ["terreno", "Terreno"],
                            ["oficina", "Oficina"],
                            ["local", "Local"],
                            ["industrial", "Industrial"],
                            ["villa", "Villa"],
                            ["otro", "Otro"],
                          ].map(([v, n]) => (
                            <option key={v} value={v}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label>
                        Precio
                        <input
                          type="number"
                          min="0"
                          value={property.price}
                          onChange={(e) =>
                            update("price", Number(e.target.value))
                          }
                        />
                      </label>
                      <label>
                        Moneda
                        <select
                          value={property.currency}
                          onChange={(e) => update("currency", e.target.value)}
                        >
                          {["MXN", "USD", "EUR"].map((v) => (
                            <option key={v}>{v}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <label className="lc-checkbox">
                      <input
                        type="checkbox"
                        checked={property.featured}
                        onChange={(e) => update("featured", e.target.checked)}
                      />
                      Destacar esta propiedad
                    </label>
                  </section>
                  <section className="lc-panel">
                    <h2>Ubicación y características</h2>
                    <label>
                      Dirección
                      <input
                        value={property.address}
                        onChange={(e) => update("address", e.target.value)}
                      />
                    </label>
                    <div className="lc-form-grid">
                      {[
                        ["city", "Ciudad"],
                        ["state", "Estado"],
                        ["country", "País"],
                      ].map(([key, label]) => (
                        <label key={key}>
                          {label}
                          <input
                            value={String(property[key as keyof Property])}
                            onChange={(e) =>
                              update(key as keyof Property, e.target.value)
                            }
                          />
                        </label>
                      ))}
                      {[
                        ["bedrooms", "Recámaras"],
                        ["bathrooms", "Baños"],
                        ["parking", "Estacionamientos"],
                        ["area", "Construcción (m²)"],
                        ["landArea", "Terreno (m²)"],
                      ].map(([key, label]) => (
                        <label key={key}>
                          {label}
                          <input
                            type="number"
                            min="0"
                            step={
                              key === "area" || key === "landArea"
                                ? "0.01"
                                : key === "bathrooms" ? "0.5" : "1"
                            }
                            value={Number(property[key as keyof Property] ?? 0)}
                            onChange={(e) =>
                              update(
                                key as keyof Property,
                                Number(e.target.value),
                              )
                            }
                          />
                        </label>
                      ))}
                    </div>
                  </section>
                  <section className="lc-panel">
                    <h2>Descripción</h2>
                    <RichEditor
                      identity={record.id + locale}
                      value={property.description}
                      onChange={(html) => update("description", html)}
                    />
                    <label>
                      Amenidades <span className="lc-muted">Una por línea</span>
                      <textarea
                        rows={5}
                        value={property.amenities.join("\n")}
                        onChange={(e) =>
                          update("amenities", e.target.value.split("\n"))
                        }
                      />
                    </label>
                  </section>
                </div>
                <aside>
                  <section className="lc-panel">
                    <h2>Foto principal</h2>
                    {property.image ? (
                      <img
                        className="lc-cover-preview"
                        src={mediaUrl(property.image)}
                        alt={property.title}
                      />
                    ) : (
                      <div className="lc-photo-placeholder">
                        La primera impresión cuenta
                      </div>
                    )}
                    <button
                      className="lc-button"
                      disabled={uploading}
                      onClick={() => {
                        uploadMode.current = "main";
                        fileInput.current?.click();
                      }}
                    >
                      Subir foto
                    </button>
                    <label>
                      O elegir de la biblioteca
                      <select
                        value={property.image}
                        onChange={(e) => update("image", e.target.value)}
                      >
                        <option value="">Seleccionar foto</option>
                        {media.map((m) => (
                          <option value={m.id} key={m.id}>
                            {m.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <p className="lc-small">
                      JPG, PNG o WebP · Hasta 3 MB por foto
                    </p>
                  </section>
                  <section className="lc-panel">
                    <h2>Galería de fotos</h2>
                    <div className="lc-gallery">
                      {property.gallery.map((id, i) => (
                        <div key={id}>
                          <img src={mediaUrl(id)} alt={"Foto " + (i + 1)} />
                          <div>
                            <button
                              aria-label={"Mover foto " + (i + 1) + " antes"}
                              disabled={i === 0}
                              onClick={() => {
                                const g = [...property.gallery];
                                [g[i - 1], g[i]] = [g[i], g[i - 1]];
                                update("gallery", g);
                              }}
                            >
                              ↑
                            </button>
                            <button
                              aria-label={"Quitar foto " + (i + 1)}
                              onClick={() =>
                                update(
                                  "gallery",
                                  property.gallery.filter((x) => x !== id),
                                )
                              }
                            >
                              Quitar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      className="lc-button"
                      disabled={uploading}
                      onClick={() => {
                        uploadMode.current = "gallery";
                        fileInput.current?.click();
                      }}
                    >
                      {uploading ? "Subiendo…" : "+ Agregar fotos"}
                    </button>
                    <label>
                      Agregar de la biblioteca
                      <select
                        value=""
                        onChange={(e) => {
                          if (
                            e.target.value &&
                            !property.gallery.includes(e.target.value)
                          )
                            update("gallery", [
                              ...property.gallery,
                              e.target.value,
                            ]);
                        }}
                      >
                        <option value="">Seleccionar foto</option>
                        {media.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.title}
                          </option>
                        ))}
                      </select>
                    </label>
                  </section>
                  {record.published && (
                    <section className="lc-panel">
                      <a
                        className="lc-button"
                        target="_blank"
                        rel="noopener noreferrer"
                        href={
                          (locale === "es"
                            ? "/listing_details_05"
                            : "/" + locale + "/property-details") +
                          "?id=" +
                          record.id
                        }
                      >
                        Ver propiedad publicada
                      </a>
                      <button
                        className="lc-text-button"
                        disabled={busy}
                        onClick={() => {
                          if (
                            confirm(
                              "¿Retirar esta propiedad del sitio? Su borrador y sus fotos se conservarán.",
                            )
                          )
                            void saveProperty("unpublish");
                        }}
                      >
                        Retirar del sitio
                      </button>
                    </section>
                  )}
                </aside>
              </div>
            </>
          )}
          {view === "content" && (
            <>
              <div className="lc-page-head">
                <div>
                  <span className="lc-eyebrow">EDITA SOBRE TU SITIO</span>
                  <h1>Editor visual</h1>
                  <p>Haz clic en un texto del sitio para editarlo.</p>
                </div>
                <div className="lc-actions">
                  <select
                    aria-label="Página"
                    value={page}
                    onChange={(e) => {
                      if (leave()) {
                        setPage(e.target.value);
                        setFields([]);
                        setSelected(null);
                      }
                    }}
                  >
                    {pages.map(([v, n]) => (
                      <option key={v} value={v}>
                        {n}
                      </option>
                    ))}
                  </select>
                  <button
                    className="lc-button"
                    onClick={() => setMobile(!mobile)}
                  >
                    {mobile ? "Vista de escritorio" : "Vista móvil"}
                  </button>
                </div>
              </div>
              <div className="lc-visual-grid">
                <div className="lc-preview-wrap">
                  <iframe
                    ref={frame}
                    title="Vista previa editable del sitio"
                    src={previewPath}
                    style={{ pointerEvents: fields.length ? "auto" : "none" }}
                    className={mobile ? "mobile" : ""}
                  />
                </div>
                <aside className="lc-panel lc-text-panel">
                  {selected ? (
                    <>
                      <span className="lc-eyebrow">TEXTO SELECCIONADO</span>
                      <h2>Hazlo tuyo.</h2>
                      {selected.kind === "image" ? (
                        <>
                          <img
                            className="lc-cover-preview"
                            src={value}
                            alt="Imagen seleccionada"
                          />
                          <button
                            className="lc-button"
                            disabled={uploading}
                            onClick={() => fileInput.current?.click()}
                          >
                            {uploading ? "Subiendo…" : "Subir imagen"}
                          </button>
                          <label>
                            Elegir de la biblioteca
                            <select
                              value={
                                value.startsWith("/api/studio-media/")
                                  ? value.split("/").pop()
                                  : ""
                              }
                              onChange={(e) => {
                                if (e.target.value)
                                  changeText(
                                    "/api/studio-media/" + e.target.value,
                                  );
                              }}
                            >
                              <option value="">Seleccionar imagen</option>
                              {media.map((m) => (
                                <option key={m.id} value={m.id}>
                                  {m.title}
                                </option>
                              ))}
                            </select>
                          </label>
                        </>
                      ) : (
                        <RichEditor
                          inline
                          identity={selected.key + locale}
                          value={value}
                          onChange={changeText}
                        />
                      )}
                      <p className="lc-small">
                        {dirty
                          ? "Tienes cambios sin guardar."
                          : "El borrador se mantiene privado hasta publicar."}
                      </p>
                      <div className="lc-stack">
                        <button
                          className="lc-button"
                          disabled={busy}
                          onClick={() => saveText("save")}
                        >
                          Guardar borrador
                        </button>
                        <button
                          className="lc-button lc-primary"
                          disabled={busy}
                          onClick={() => saveText("publish")}
                        >
                          Publicar texto
                        </button>
                        <button
                          className="lc-text-button"
                          disabled={busy}
                          onClick={() => {
                            if (
                              confirm("¿Restaurar el texto original del sitio?")
                            )
                              void saveText("reset");
                          }}
                        >
                          Restaurar original
                        </button>
                      </div>
                      <hr />
                    </>
                  ) : (
                    <>
                      <h2>Selecciona un texto.</h2>
                      <p>
                        Los bordes azules señalan el contenido que puedes
                        editar.
                      </p>
                    </>
                  )}
                  <h3>Textos de esta página</h3>
                  <div className="lc-field-list">
                    {fields.map((f) => (
                      <button key={f.key} onClick={() => selectText(f)}>
                        {f.kind === "image"
                          ? "Imagen · " + f.key
                          : strip(f.html).slice(0, 110) || "Texto vacío"}
                        {texts.some(
                          (t) =>
                            t.key === f.key &&
                            t.locale === locale &&
                            t.draft !== t.published,
                        ) && <small>Borrador pendiente</small>}
                      </button>
                    ))}
                    {!fields.length && (
                      <p className="lc-small">
                        Cargando los textos de la página…
                      </p>
                    )}
                  </div>
                </aside>
              </div>
            </>
          )}
          {view === "media" && (
            <>
              <div className="lc-page-head">
                <div>
                  <span className="lc-eyebrow">TUS IMÁGENES</span>
                  <h1>Biblioteca</h1>
                  <p>Todas las fotos de tus propiedades, en un solo lugar.</p>
                </div>
                <button
                  className="lc-button lc-primary"
                  disabled={uploading}
                  onClick={() => fileInput.current?.click()}
                >
                  {uploading ? "Subiendo…" : "+ Subir imágenes"}
                </button>
              </div>
              <p className="lc-small">
                JPG, PNG o WebP · Hasta 3 MB por imagen. Las fotos de esta
                biblioteca están destinadas al sitio web.
              </p>
              <div className="lc-media-grid">
                {media.map((m) => (
                  <figure key={m.id}>
                    <img loading="lazy" src={mediaUrl(m.id)} alt={m.title} />
                    <figcaption>{m.title}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
          {view === "guide" && (
            <>
              <span className="lc-eyebrow">HECHO PARA TI</span>
              <h1>Tu Studio, paso a paso.</h1>
              <div className="lc-guide">
                <section className="lc-panel">
                  <h2>Agregar o editar una propiedad</h2>
                  <p>
                    Entra en Propiedades y elige una ficha o pulsa Nueva
                    propiedad. Completa el título, la ubicación, el precio y sus
                    características. Agrega una foto principal y las imágenes de
                    la galería.
                  </p>
                  <p>
                    Escribe la descripción con el editor de formato. Puedes usar
                    negritas, cursivas y listas. Guarda el borrador para
                    continuar después.
                  </p>
                </section>
                <section className="lc-panel">
                  <h2>Publicar y retirar</h2>
                  <p>
                    Publicar propiedad guarda la ficha en el idioma seleccionado
                    y la hace visible en el sitio. Se necesita título, URL,
                    precio y foto principal. Las otras traducciones se
                    conservan.
                  </p>
                  <p>
                    Retirar del sitio oculta la propiedad en todos los idiomas.
                    Conserva su borrador y las fotos para volver a publicarla
                    después.
                  </p>
                </section>
                <section className="lc-panel">
                  <h2>Editar el contenido del sitio</h2>
                  <p>
                    Abre Editor visual, elige la página y el idioma. Haz clic
                    sobre un texto con borde azul. Dale formato, guarda un
                    borrador o pulsa Publicar texto. El cambio estará disponible
                    al recargar el sitio.
                  </p>
                  <p>
                    Restaurar original recupera el texto incluido en el diseño.
                    Los cambios de estructura y nuevas páginas se realizan con
                    tu equipo web.
                  </p>
                </section>
                <section className="lc-panel">
                  <h2>Idiomas y fotos</h2>
                  <p>
                    El selector superior cambia el idioma del contenido. Las
                    traducciones se editan de forma independiente. Una propiedad
                    sin traducción muestra la versión en español.
                  </p>
                  <p>
                    Usa fotos JPG, PNG o WebP de hasta 3 MB. Puedes ordenar y
                    quitar fotos de una galería sin borrar el archivo original
                    de la biblioteca.
                  </p>
                </section>
              </div>
            </>
          )}
          {view === "account" && (
            <>
              <span className="lc-eyebrow">TU ACCESO PRIVADO</span>
              <h1>Mi cuenta</h1>
              <section className="lc-panel lc-account">
                <h2>{user.name}</h2>
                <p>Actualiza tu contraseña de acceso al Studio.</p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const f = new FormData(e.currentTarget);
                    if (f.get("password") !== f.get("confirm")) {
                      setError("Las contraseñas no coinciden.");
                      return;
                    }
                    void run(async () => {
                      await api("password", { password: f.get("password") });
                      setUser(null);
                      setNotice(
                        "Contraseña actualizada. Inicia sesión con tu nueva contraseña.",
                      );
                    });
                  }}
                >
                  <label>
                    Nueva contraseña
                    <input
                      type="password"
                      name="password"
                      minLength={14}
                      required
                      autoComplete="new-password"
                    />
                  </label>
                  <label>
                    Confirmar contraseña
                    <input
                      type="password"
                      name="confirm"
                      minLength={14}
                      required
                      autoComplete="new-password"
                    />
                  </label>
                  <button className="lc-button lc-primary" disabled={busy}>
                    Actualizar contraseña
                  </button>
                </form>
              </section>
            </>
          )}
        </main>
        <footer className="lc-footer">
          LC Inmobiliaria · Studio<span>Tu portafolio, siempre al día.</span>
        </footer>
      </div>
      <input
        ref={fileInput}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple={view !== "edit" || uploadMode.current === "gallery"}
        hidden
        onChange={(e) => void upload(e.target.files)}
      />
    </div>
  );
}
