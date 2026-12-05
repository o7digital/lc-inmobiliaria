import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("about", "it");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function AboutUsIt() {
  return (
    <>
      <HeaderFive locale="it" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.it.about-us.page.1"}>Chi Siamo</CmsText></h1>

        <p className="mb-4"><CmsText contentKey={"app.it.about-us.page.2"}>
          In <strong>LC Inmobiliaria</strong>, offriamo un servizio basato su fiducia, esperienza
          e trasparenza. La nostra fondatrice, <strong>Ma. de Lourdes Cazares Arce</strong>,
          ha oltre <strong>20 anni di esperienza nel settore immobiliare</strong>.
        </CmsText></p>

        <p className="mb-4"><CmsText contentKey={"app.it.about-us.page.3"}>
          Negli anni abbiamo costruito <strong>partnership strategiche affidabili</strong>, utili
          per realizzare operazioni sicure e di successo.
        </CmsText></p>

        <h2 className="text-2xl font-semibold mt-8 mb-4"><CmsText contentKey={"app.it.about-us.page.4"}>La Nostra Passione</CmsText></h2>
        <p className="mb-4"><CmsText contentKey={"app.it.about-us.page.5"}>
          Aiutare le persone a trovare la <strong>casa perfetta</strong> o l&apos;
          <strong>immobile ideale per il business</strong>.
        </CmsText></p>
      </main>
      <FooterThree locale="it" />
    </>
  );
}
