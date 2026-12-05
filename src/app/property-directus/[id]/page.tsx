import { legacyPropertyRedirect } from "@/components/seo/PropertyPage";
export default async function Page({ params }: { params: Promise<{ id: string }> }) { return legacyPropertyRedirect(await params); }
