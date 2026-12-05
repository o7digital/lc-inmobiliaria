import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("about", "de");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function AboutUsDe() {
  return (
    <>
      <HeaderFive locale="de" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.de.about-us.page.1"}>Uber Uns</CmsText></h1>

        <p className="mb-4"><CmsText contentKey={"app.de.about-us.page.2"}>
          Bei <strong>LC Inmobiliaria</strong> arbeiten wir mit Vertrauen, Erfahrung und Transparenz.
          Unsere Gruenderin, <strong>Ma. de Lourdes Cazares Arce</strong>, verfuegt ueber
          <strong> mehr als 20 Jahre Erfahrung im Immobilienbereich</strong>.
        </CmsText></p>

        <p className="mb-4"><CmsText contentKey={"app.de.about-us.page.3"}>
          Durch <strong>strategische Partnerschaften</strong> realisieren wir sichere und erfolgreiche
          Transaktionen fuer unsere Kunden.
        </CmsText></p>
      </main>
      <FooterThree locale="de" />
    </>
  );
}
