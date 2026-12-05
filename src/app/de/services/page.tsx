import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("services", "de");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function ServicesDe() {
  return (
    <>
      <HeaderFive locale="de" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.de.services.page.1"}>Dienstleistungen</CmsText></h1>

        <p className="mb-6"><CmsText contentKey={"app.de.services.page.2"}>
          Bei <strong>LC Inmobiliaria</strong> bieten wir umfassende Loesungen fuer Kauf,
          Verkauf, Vermietung und Investitionen.
        </CmsText></p>

        <ul className="list-disc list-inside space-y-3">
          <li><CmsText contentKey={"app.de.services.page.3"}><strong>Verkauf und Vermietung</strong> von Wohn- und Gewerbeimmobilien.</CmsText></li>
          <li><CmsText contentKey={"app.de.services.page.4"}><strong>Rechtliche und administrative Beratung</strong> fuer Vertraege und Prozesse.</CmsText></li>
          <li><CmsText contentKey={"app.de.services.page.5"}><strong>Komplette Abwicklung</strong> von der Suche bis zum Abschluss.</CmsText></li>
          <li><CmsText contentKey={"app.de.services.page.6"}><strong>Netzwerk vertrauensvoller Partner</strong> fuer mehr Chancen.</CmsText></li>
        </ul>
      </main>
      <FooterThree locale="de" />
    </>
  );
}
