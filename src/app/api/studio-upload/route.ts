import { NextRequest, NextResponse } from "next/server";
import type { NextApiRequest, NextApiResponse } from "next";
import { assertOrigin, requireSession, StudioError } from "@/lib/studio/server";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  const headers: Record<string, string> = {};
  try {
    const req = {
      headers: Object.fromEntries(request.headers),
      cookies: Object.fromEntries(
        request.cookies.getAll().map((c) => [c.name, c.value]),
      ),
    } as NextApiRequest;
    assertOrigin(req);
    const s = await requireSession(req, {
      setHeader: (k: string, v: string) => {
        headers[k] = v;
      },
    } as NextApiResponse);
    if (Number(request.headers.get("content-length")) > 4 * 1024 * 1024)
      throw new StudioError(413, "La imagen debe pesar menos de 3 MB.");
    const form = await request.formData(),
      file = form.get("file");
    if (
      !(file instanceof File) ||
      file.size > 3 * 1024 * 1024 ||
      file.size < 12
    )
      throw new StudioError(
        400,
        "Elige una imagen JPG, PNG o WebP de hasta 3 MB.",
      );
    const bytes = Buffer.from(await file.arrayBuffer());
    const type =
      bytes[0] === 0xff && bytes[1] === 0xd8
        ? "image/jpeg"
        : bytes
              .subarray(0, 8)
              .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
          ? "image/png"
          : bytes.toString("ascii", 0, 4) === "RIFF" &&
              bytes.toString("ascii", 8, 12) === "WEBP"
            ? "image/webp"
            : "";
    if (!type)
      throw new StudioError(
        400,
        "El archivo no es una imagen JPG, PNG o WebP válida.",
      );
    const upload = new FormData();
    upload.set("title", file.name.slice(0, 200));
    upload.set(
      "file",
      new Blob([bytes], { type }),
      file.name.replace(/[^\w.-]/g, "-"),
    );
    const response = await fetch(process.env.STUDIO_CMS_URL + "/files", {
      method: "POST",
      headers: { Authorization: "Bearer " + s.access },
      body: upload,
      signal: AbortSignal.timeout(60000),
    });
    if (!response.ok)
      throw new StudioError(
        response.status === 403 ? 403 : 502,
        "No se pudo subir la imagen.",
      );
    const data = (await response.json()).data;
    return NextResponse.json({ id: data.id, title: data.title }, { headers });
  } catch (e) {
    return NextResponse.json(
      {
        error:
          e instanceof StudioError ? e.message : "No se pudo subir la imagen.",
      },
      { status: e instanceof StudioError ? e.status : 500, headers },
    );
  }
}
