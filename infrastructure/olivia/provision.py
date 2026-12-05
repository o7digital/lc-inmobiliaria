"""Provision only the new LC service; credentials never enter source control."""
from pathlib import Path
import os
import secrets

root = Path("/opt/o7/apps/lc-inmobiliaria-olivia36")
assert root.is_dir()
if (root / ".env").exists() or (root / ".env.db").exists():
    assert (root / ".env").exists() and (root / ".env.db").exists(), "Review partial provisioning"
    raise SystemExit("Existing LC credentials retained; no changes made.")
source = {}
for line in Path("/opt/o7/apps/cusi-olivia36/.env").read_text().splitlines():
    if "=" in line and not line.lstrip().startswith("#"):
        key, value = line.split("=", 1)
        source[key.strip()] = value.strip().strip('"').strip("'")
assert source.get("OPENAI_API_KEY") and source.get("OPENAI_MODEL_BALANCED"), "The configured Olivia provider is required"
password = secrets.token_hex(32)
config = {
    "DATABASE_URL": f"postgresql+psycopg://lc:{password}@postgres:5432/lc",
    "LC_OLIVIA_GATEWAY_KEY": secrets.token_urlsafe(48),
    "EMBEDDING_PROVIDER": "local-hash",
    "EMBEDDING_DIMENSIONS": "1536",
    "LOCAL_LLM_ENABLED": "false",
    "CHAT_TIMEOUT_SECONDS": "42",
    "OPENAI_API_KEY": source["OPENAI_API_KEY"],
    "OPENAI_MODEL_BALANCED": source["OPENAI_MODEL_BALANCED"],
}
if source.get("OPENAI_API_URL"):
    config["OPENAI_API_URL"] = source["OPENAI_API_URL"]
database = {"POSTGRES_USER": "lc", "POSTGRES_PASSWORD": password, "POSTGRES_DB": "lc"}
for name, values in [(".env", config), (".env.db", database)]:
    fd = os.open(root / name, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
    with os.fdopen(fd, "w") as stream:
        stream.write("\n".join(f"{key}={value}" for key, value in values.items()) + "\n")
print("Unique LC database and gateway credentials created; existing Olivia provider reused server-side.")
