import type { NextApiRequest, NextApiResponse } from "next";
import { validMedia } from "@/lib/studio/model";
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "GET" && req.method !== "HEAD")
    return res.status(405).end();
  const id = String(req.query.id);
  if (
    !validMedia(id) ||
    !process.env.STUDIO_CMS_URL ||
    !process.env.STUDIO_READ_TOKEN
  )
    return res.status(404).end();
  try {
    const response = await fetch(`${process.env.STUDIO_CMS_URL}/assets/${id}`, {
      headers: { Authorization: `Bearer ${process.env.STUDIO_READ_TOKEN}` },
      signal: AbortSignal.timeout(30000),
    });
    const type = response.headers.get("content-type") || "";
    if (!response.ok || !/^image\/(jpeg|png|webp|avif)$/.test(type))
      return res.status(404).end();
    res.setHeader("Content-Type", type);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, max-age=86400, immutable");
    if (req.method === "HEAD") return res.end();
    return res.send(Buffer.from(await response.arrayBuffer()));
  } catch {
    return res.status(502).end();
  }
}
