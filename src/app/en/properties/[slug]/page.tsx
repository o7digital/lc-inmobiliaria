import { PropertyPage, generatePropertyMetadata } from "@/components/seo/PropertyPage";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) { return generatePropertyMetadata((await params).slug, "en"); }
export default async function Page({ params }: Props) { return <PropertyPage lookup={(await params).slug} locale="en" />; }
