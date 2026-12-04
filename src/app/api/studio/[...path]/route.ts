import { NextRequest, NextResponse } from "next/server";
import type { NextApiRequest, NextApiResponse } from "next";
import handler from "@/lib/studio/handler";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
async function handle(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  if (Number(request.headers.get("content-length")) > 1024 * 1024)
    return NextResponse.json(
      { error: "El contenido es demasiado grande." },
      { status: 413 },
    );
  let body: unknown;
  if (request.method === "POST")
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Contenido inválido." },
        { status: 400 },
      );
    }
  const route = await params;
  let status = 200,
    result: unknown = null;
  const headers = new Headers();
  const res = {
    status: (n: number) => {
      status = n;
      return res;
    },
    json: (data: unknown) => {
      result = data;
      return res;
    },
    setHeader: (k: string, v: string) => {
      headers.set(k, v);
      return res;
    },
  };
  const req = {
    method: request.method,
    headers: Object.fromEntries(request.headers),
    cookies: Object.fromEntries(
      request.cookies.getAll().map((c) => [c.name, c.value]),
    ),
    query: { path: route.path },
    body,
  };
  await handler(
    req as unknown as NextApiRequest,
    res as unknown as NextApiResponse,
  );
  return NextResponse.json(result, { status, headers });
}
export { handle as GET, handle as POST };
