import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "crypto";
import type { NextApiRequest, NextApiResponse } from "next";

export class StudioError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
const cookieName = "lc_studio";
export const configured = () =>
  Boolean(process.env.STUDIO_CMS_URL && process.env.STUDIO_READ_TOKEN);
export async function cms(
  path: string,
  token: string,
  method = "GET",
  body?: unknown,
) {
  if (!process.env.STUDIO_CMS_URL)
    throw new StudioError(503, "El Studio todavía no está configurado.");
  const response = await fetch(process.env.STUDIO_CMS_URL + path, {
    method,
    cache: "no-store",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok)
    throw new StudioError(
      [401, 403, 429].includes(response.status) ? response.status : 502,
      response.status === 401
        ? "Vuelve a iniciar sesión."
        : response.status === 403
          ? "Tu cuenta no tiene permiso para esta acción."
          : response.status === 429
            ? "Demasiados intentos. Espera un momento antes de volver a intentar."
            : "No se pudo guardar. Inténtalo de nuevo.",
    );
  return response.status === 204 ? {} : (await response.json()).data;
}
export const readCms = (path: string) =>
  cms(path, process.env.STUDIO_READ_TOKEN || "");
function key() {
  if (
    !process.env.STUDIO_SESSION_SECRET ||
    process.env.STUDIO_SESSION_SECRET.length < 32
  )
    throw new StudioError(
      503,
      "La conexión privada del Studio no está configurada.",
    );
  return createHash("sha256")
    .update(process.env.STUDIO_SESSION_SECRET)
    .digest();
}
type Session = {
  access: string;
  refresh: string;
  expires: number;
  until: number;
  name: string;
};
function seal(data: Session) {
  const iv = randomBytes(12),
    cipher = createCipheriv("aes-256-gcm", key(), iv);
  return Buffer.concat([
    iv,
    cipher.update(JSON.stringify(data)),
    cipher.final(),
    cipher.getAuthTag(),
  ]).toString("base64url");
}
function unseal(raw: string): Session {
  const b = Buffer.from(raw, "base64url"),
    decipher = createDecipheriv("aes-256-gcm", key(), b.subarray(0, 12));
  decipher.setAuthTag(b.subarray(-16));
  return JSON.parse(
    Buffer.concat([
      decipher.update(b.subarray(12, -16)),
      decipher.final(),
    ]).toString(),
  );
}
export function setSession(res: NextApiResponse, session?: Session) {
  res.setHeader(
    "Set-Cookie",
    `${cookieName}=${session ? seal(session) : ""}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${session ? Math.max(0, Math.floor((session.until - Date.now()) / 1000)) : 0}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
  );
}
export async function requireSession(
  req: NextApiRequest,
  res: NextApiResponse,
): Promise<Session> {
  let s: Session;
  try {
    s = unseal(req.cookies[cookieName] || "");
    if (s.until < Date.now()) throw Error();
  } catch {
    throw new StudioError(401, "Inicia sesión para continuar.");
  }
  if (s.expires < Date.now() + 30000) {
    const data = await cms("/auth/refresh", "", "POST", {
      refresh_token: s.refresh,
      mode: "json",
    });
    s = {
      ...s,
      access: data.access_token,
      refresh: data.refresh_token,
      expires: Date.now() + data.expires,
    };
    setSession(res, s);
  }
  return s;
}
export function assertOrigin(req: NextApiRequest) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  let origin: URL;
  try {
    origin = new URL(req.headers.origin || "");
  } catch {
    throw new StudioError(403, "Origen no autorizado.");
  }
  if (
    origin.host !== host ||
    !["http:", "https:"].includes(origin.protocol) ||
    (process.env.NODE_ENV === "production" && origin.protocol !== "https:")
  )
    throw new StudioError(403, "Origen no autorizado.");
}
export async function login(req: NextApiRequest, res: NextApiResponse) {
  const { email, password } = req.body || {};
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    typeof password !== "string" ||
    password.length > 1000
  )
    throw new StudioError(400, "Introduce tu correo y contraseña.");
  // Directus also enforces persistent login rate limits across Vercel instances.
  const data = await cms("/auth/login", "", "POST", {
    email,
    password,
    mode: "json",
  });
  const user = await cms(
    "/users/me?fields=id,first_name,email",
    data.access_token,
  );
  await cms("/items/lc_properties?limit=1&fields=id", data.access_token);
  setSession(res, {
    access: data.access_token,
    refresh: data.refresh_token,
    expires: Date.now() + data.expires,
    until: Date.now() + 8 * 3600000,
    name: user.first_name || user.email,
  });
  return { name: user.first_name || user.email };
}
