import type { NextApiRequest, NextApiResponse } from "next";
import { configured, readCms } from "@/lib/studio/server";
import { cleanHtml } from "@/lib/studio/model";
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "GET") return res.status(405).end();
  res.setHeader("Cache-Control", "no-store");
  if (!configured()) return res.json({});
  try {
    const rows = await readCms(
      "/items/lc_content?limit=-1&fields=key,locale,published",
    );
    return res.json(
      Object.fromEntries(
        rows
          .filter((r: any) => r.published !== null)
          .map((r: any) => [r.locale + ":" + r.key, cleanHtml(r.published)]),
      ),
    );
  } catch {
    return res
      .status(503)
      .json({ error: "Contenido temporalmente no disponible." });
  }
}
