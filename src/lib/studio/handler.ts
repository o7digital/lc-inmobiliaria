import type { NextApiRequest, NextApiResponse } from "next";
import { createHash, randomUUID } from "crypto";
import {
  assertOrigin,
  cms,
  login,
  requireSession,
  setSession,
  StudioError,
} from "@/lib/studio/server";
import {
  cleanHtml,
  locales,
  validId,
  validateProperty,
} from "@/lib/studio/model";
import { revalidateTag } from "next/cache";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  try {
    const path = ((req.query.path as string[]) || []).join("/");
    if (!["GET", "POST"].includes(req.method || ""))
      throw new StudioError(405, "Método no permitido.");
    if (req.method === "POST") assertOrigin(req);
    if (path === "login" && req.method === "POST")
      return res.json(await login(req, res));
    if (path === "logout" && req.method === "POST") {
      try {
        const s = await requireSession(req, res);
        await cms("/auth/logout", "", "POST", { refresh_token: s.refresh });
      } catch {
        /* expire local session even after revocation */
      }
      setSession(res);
      return res.json({ ok: true });
    }
    const s = await requireSession(req, res);
    if (path === "session" && req.method === "GET")
      return res.json({ name: s.name });
    if (path === "properties" && req.method === "GET")
      return res.json(
        await cms("/items/lc_properties?limit=-1&sort=id", s.access),
      );
    if (path === "content" && req.method === "GET")
      return res.json(await cms("/items/lc_content?limit=-1", s.access));
    if (path === "media" && req.method === "GET")
      return res.json(
        await cms(
          "/files?limit=200&sort=-uploaded_on&fields=id,title,type,width,height,filesize",
          s.access,
        ),
      );
    if (path === "password" && req.method === "POST") {
      const { password } = req.body || {};
      if (
        typeof password !== "string" ||
        password.length < 14 ||
        password.length > 200
      )
        throw new StudioError(
          400,
          "Utiliza una contraseña de al menos 14 caracteres.",
        );
      const user = await cms("/users/me?fields=id", s.access);
      await cms("/users/" + user.id, s.access, "PATCH", { password });
      setSession(res);
      return res.json({ ok: true });
    }
    if (path === "properties" && req.method === "POST") {
      const b = req.body || {},
        id = b.id || randomUUID();
      if (
        !validId(id) ||
        !locales.includes(b.locale) ||
        !["save", "publish", "unpublish", "archive"].includes(b.action)
      )
        throw new StudioError(400, "Operación inválida.");
      const rows = await cms(
        `/items/lc_properties?filter[id][_eq]=${encodeURIComponent(id)}&limit=1`,
        s.access,
      );
      const old = rows[0];
      if ((old?.revision || 0) !== b.revision)
        throw new StudioError(
          409,
          "Esta ficha cambió en otra ventana. Recarga antes de guardar.",
        );
      const draft = { ...(old?.draft || {}) },
        published = { ...(old?.published || {}) };
      if (b.action === "save" || b.action === "publish") {
        const property = validateProperty(b.property);
        const others = await cms(
          "/items/lc_properties?limit=-1&fields=id,draft,published",
          s.access,
        );
        if (
          others.some(
            (r: any) =>
              r.id !== id &&
              (r.draft?.[b.locale]?.slug === property.slug ||
                r.published?.[b.locale]?.slug === property.slug),
          )
        )
          throw new StudioError(409, "Otra propiedad ya utiliza esta URL.");
        draft[b.locale] = property;
        if (b.action === "publish") {
          if (!property.image || !property.price)
            throw new StudioError(
              400,
              "Añade un precio y una foto principal antes de publicar.",
            );
          published[b.locale] = property;
        }
      }
      if (b.action === "unpublish" || b.action === "archive")
        for (const locale of Object.keys(published)) delete published[locale];
      const data = {
        id,
        draft,
        published: Object.keys(published).length ? published : null,
        revision: (old?.revision || 0) + 1,
      };
      return res.json(
        await cms(
          "/items/lc_properties" + (old ? "/" + encodeURIComponent(id) : ""),
          s.access,
          old ? "PATCH" : "POST",
          data,
        ),
      );
    }
    if (path === "content" && req.method === "POST") {
      const b = req.body || {};
      if (
        !locales.includes(b.locale) ||
        typeof b.key !== "string" ||
        !/^[a-zA-Z0-9._:-]{1,160}$/.test(b.key) ||
        typeof b.value !== "string" ||
        b.value.length > 50000 ||
        !["save", "publish", "reset"].includes(b.action)
      )
        throw new StudioError(400, "Contenido inválido.");
      const id = createHash("sha256")
        .update(b.locale + ":" + b.key)
        .digest("hex")
        .slice(0, 32);
      const rows = await cms(
          `/items/lc_content?filter[id][_eq]=${id}&limit=1`,
          s.access,
        ),
        old = rows[0];
      if ((old?.revision || 0) !== b.revision)
        throw new StudioError(
          409,
          "El texto cambió en otra ventana. Recarga antes de guardar.",
        );
      const draft = b.action === "reset" ? null : cleanHtml(b.value);
      const data = {
        id,
        key: b.key,
        locale: b.locale,
        draft,
        published:
          b.action === "publish" || b.action === "reset"
            ? draft
            : (old?.published ?? null),
        revision: (old?.revision || 0) + 1,
      };
      const saved = await cms(
        "/items/lc_content" + (old ? "/" + id : ""),
        s.access,
        old ? "PATCH" : "POST",
        data,
      );
      if (b.action !== "save") revalidateTag("lc-content");
      return res.json(saved);
    }
    throw new StudioError(404, "Página no encontrada.");
  } catch (e) {
    if (e instanceof StudioError)
      return res.status(e.status).json({ error: e.message });
    if (
      e instanceof Error &&
      /inválid|Introduce|Campo|Número|Amenidades|Imagen|Galería|Valor/.test(
        e.message,
      )
    )
      return res.status(400).json({ error: e.message });
    console.error(
      "Studio operation failed",
      e instanceof Error ? e.message : "unknown",
    );
    return res
      .status(500)
      .json({ error: "No se pudo completar la operación." });
  }
}
