import { cleanHtml } from "./model";
export async function publishedContent(): Promise<Record<string, string>> {
  if (!process.env.STUDIO_CMS_URL || !process.env.STUDIO_READ_TOKEN) return {};
  const response = await fetch(
    process.env.STUDIO_CMS_URL +
      "/items/lc_content?limit=-1&fields=key,locale,published",
    {
      headers: { Authorization: "Bearer " + process.env.STUDIO_READ_TOKEN },
      next: { revalidate: 300, tags: ["lc-content"] },
      signal: AbortSignal.timeout(15000),
    },
  );
  if (!response.ok) throw Error("Published website content unavailable");
  const { data } = await response.json();
  return Object.fromEntries(
    data
      .filter((r: any) => r.published !== null)
      .map((r: any) => [r.locale + ":" + r.key, cleanHtml(r.published)]),
  );
}
