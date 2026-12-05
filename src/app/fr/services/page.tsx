import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("services", "fr");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function ServicesFr() {
  return (
    <>
      <HeaderFive locale="fr" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.fr.services.page.1"}>Services</CmsText></h1>

        <p className="mb-6"><CmsText contentKey={"app.fr.services.page.2"}>
          Chez <strong>LC Inmobiliaria</strong>, nous proposons des solutions completes pour
          investir, acheter, vendre ou louer des proprietes.
        </CmsText></p>

        <ul className="list-disc list-inside space-y-3">
          <li><CmsText contentKey={"app.fr.services.page.3"}><strong>Vente et location</strong> de biens residentiels et commerciaux.</CmsText></li>
          <li><CmsText contentKey={"app.fr.services.page.4"}><strong>Accompagnement juridique et administratif</strong> pour contrats et actes.</CmsText></li>
          <li><CmsText contentKey={"app.fr.services.page.5"}><strong>Gestion complete des operations</strong> de la recherche a la signature.</CmsText></li>
          <li><CmsText contentKey={"app.fr.services.page.6"}><strong>Partenariats de confiance</strong> pour elargir les opportunites.</CmsText></li>
          <li><CmsText contentKey={"app.fr.services.page.7"}><strong>Suivi personnalise</strong> tout au long du processus.</CmsText></li>
        </ul>
      </main>
      <FooterThree locale="fr" />
    </>
  );
}
