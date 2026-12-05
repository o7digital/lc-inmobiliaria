import { legacyPropertyRedirect } from "@/components/seo/PropertyPage";
export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; slug?: string }> }) { return legacyPropertyRedirect(await searchParams, "en"); }
