import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { execFileSync } from "node:child_process";
const root = homedir() + "/.local/share/lc-inmobiliaria-studio";
await mkdir(root, { recursive: true, mode: 0o700 });
let access;
try {
  access = JSON.parse(await readFile(root + "/access.json", "utf8"));
} catch (e) {
  if (e.code !== "ENOENT") throw e;
  access = {
    email: "olivier.steineur@icloud.com",
    password: randomBytes(24).toString("base64url"),
    adminToken: randomBytes(32).toString("hex"),
    readToken: randomBytes(32).toString("hex"),
    secret: randomBytes(48).toString("hex"),
  };
  await writeFile(
    root + "/access.json",
    JSON.stringify(access, null, 2) + "\n",
    { mode: 0o600, flag: "wx" },
  );
}
const vars = {
  SECRET: access.secret,
  ADMIN_EMAIL: access.email,
  ADMIN_PASSWORD: access.password,
  ADMIN_TOKEN: access.adminToken,
  DB_CLIENT: "pg",
  DB_HOST: "${{Postgres.PGHOST}}",
  DB_PORT: "${{Postgres.PGPORT}}",
  DB_DATABASE: "${{Postgres.PGDATABASE}}",
  DB_USER: "${{Postgres.PGUSER}}",
  DB_PASSWORD: "${{Postgres.PGPASSWORD}}",
  STORAGE_LOCATIONS: "local",
  STORAGE_LOCAL_ROOT: "/directus/uploads",
  WEBSOCKETS_ENABLED: "false",
  TELEMETRY: "false",
  AUTH_LOGIN_ATTEMPTS: "10",
  RATE_LIMITER_ENABLED: "true",
  RATE_LIMITER_POINTS: "100",
  RATE_LIMITER_DURATION: "1",
  FILES_MAX_UPLOAD_SIZE: "10mb",
  PROJECT_NAME: "LC Inmobiliaria Studio",
  PROJECT_COLOR: "#1879b5",
  DEFAULT_LANGUAGE: "es-ES",
};
for (const [k, v] of Object.entries(vars))
  execFileSync(
    "railway",
    [
      "variable",
      "set",
      k,
      "--stdin",
      "--service",
      "directus",
      "--environment",
      "production",
      "--project",
      "efb11167-5f5b-44d3-a733-6ec11a4121de",
      "--skip-deploys",
      "--json",
    ],
    { input: v, stdio: ["pipe", "pipe", "pipe"] },
  );
console.log(
  "Dedicated LC CMS configured. Credentials remain in the private local access file.",
);
