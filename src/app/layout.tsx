import "../styles/index.scss";
import Providers from "@/components/studio/Providers";
import GoogleTagManager from "@/components/analytics/GoogleTagManager";
import { publishedContent } from "@/lib/studio/content";
import { OrganizationSchema } from "@/components/common/JsonLdSchema";
import SEO_CONFIG, { getSocialMediaUrls } from "@/config/seo.config";
import { pageMetadata } from "@/lib/seo/metadata";
import { SITE_URL } from "@/lib/seo/routes";
import type { Metadata, Viewport } from "next";
export const metadata: Metadata = { ...pageMetadata("home"), metadataBase: new URL(SITE_URL), icons: { icon: "/favicon.svg" } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0D1A1C" };

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  const content = await publishedContent();
  const isDev = process.env.NODE_ENV === 'development'

  return (
    <html lang="es" suppressHydrationWarning={isDev}>
      <head>
        {/* Schema.org JSON-LD pour l'organisation */}
        <OrganizationSchema
          name={SEO_CONFIG.organization.name}
          url={SEO_CONFIG.siteUrl}
          logo={`${SEO_CONFIG.siteUrl}${SEO_CONFIG.organization.logo}`}
          description={SEO_CONFIG.organization.description}
          address={SEO_CONFIG.organization.address}
          contactPoint={SEO_CONFIG.organization.contact}
          sameAs={getSocialMediaUrls()}
        />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,500&display=swap" />
      </head>
      <body suppressHydrationWarning={true}>
        <GoogleTagManager />
        <div className="main-page-wrapper">
          <Providers content={content}>{children}</Providers>
        </div>
      </body>
    </html>
  )
}
