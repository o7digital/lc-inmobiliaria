import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("services", "it");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function ServicesIt() {
  return (
    <>
      <HeaderFive locale="it" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.it.services.page.1"}>Servizi</CmsText></h1>

        <p className="mb-6"><CmsText contentKey={"app.it.services.page.2"}>
          In <strong>LC Inmobiliaria</strong> offriamo soluzioni complete per clienti che vogliono
          investire, comprare, vendere o affittare immobili.
        </CmsText></p>

        <ul className="list-disc list-inside space-y-3">
          <li><CmsText contentKey={"app.it.services.page.3"}><strong>Vendita e affitto</strong> di immobili residenziali e commerciali.</CmsText></li>
          <li><CmsText contentKey={"app.it.services.page.4"}><strong>Consulenza legale e amministrativa</strong> per contratti e pratiche.</CmsText></li>
          <li><CmsText contentKey={"app.it.services.page.5"}><strong>Gestione completa</strong> dalla ricerca alla firma finale.</CmsText></li>
          <li><CmsText contentKey={"app.it.services.page.6"}><strong>Rete di professionisti fidati</strong> per ampliare opportunita.</CmsText></li>
          <li><CmsText contentKey={"app.it.services.page.7"}><strong>Assistenza personalizzata</strong> in ogni fase.</CmsText></li>
        </ul>
      </main>
      <FooterThree locale="it" />
    </>
  );
}
