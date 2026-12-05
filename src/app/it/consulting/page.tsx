import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("consulting", "it");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function ConsultingIt() {
  return (
    <>
      <HeaderFive locale="it" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.it.consulting.page.1"}>Consulenza</CmsText></h1>

        <p className="mb-6"><CmsText contentKey={"app.it.consulting.page.2"}>
          Oltre ai servizi immobiliari, <strong>LC Inmobiliaria</strong> offre
          <strong> consulenza strategica</strong> per investitori e sviluppatori.
        </CmsText></p>

        <h2 className="text-2xl font-semibold mb-4"><CmsText contentKey={"app.it.consulting.page.3"}>Aree di Consulenza</CmsText></h2>
        <ul className="list-disc list-inside space-y-3">
          <li><CmsText contentKey={"app.it.consulting.page.4"}><strong>Analisi di mercato</strong>: trend, fattibilita e proiezioni.</CmsText></li>
          <li><CmsText contentKey={"app.it.consulting.page.5"}><strong>Valutazione di terreni e progetti</strong>: rischi e opportunita.</CmsText></li>
          <li><CmsText contentKey={"app.it.consulting.page.6"}><strong>Strutturazione operazioni</strong>: acquisto, vendita e sviluppo.</CmsText></li>
          <li><CmsText contentKey={"app.it.consulting.page.7"}><strong>Ottimizzazione portafoglio</strong>: diversificazione e valore.</CmsText></li>
        </ul>
      </main>
      <FooterThree locale="it" />
    </>
  );
}
