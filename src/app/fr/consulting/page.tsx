import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("consulting", "fr");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function ConsultingFr() {
  return (
    <>
      <HeaderFive locale="fr" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.fr.consulting.page.1"}>Conseil</CmsText></h1>

        <p className="mb-6"><CmsText contentKey={"app.fr.consulting.page.2"}>
          En plus de l&apos;intermediation immobiliere, <strong>LC Inmobiliaria</strong> offre un
          <strong> accompagnement strategique</strong> pour investisseurs et developpeurs.
        </CmsText></p>

        <h2 className="text-2xl font-semibold mb-4"><CmsText contentKey={"app.fr.consulting.page.3"}>Domaines de Conseil</CmsText></h2>
        <ul className="list-disc list-inside space-y-3">
          <li><CmsText contentKey={"app.fr.consulting.page.4"}><strong>Analyse du marche</strong> : faisabilite, tendances et projections.</CmsText></li>
          <li><CmsText contentKey={"app.fr.consulting.page.5"}><strong>Evaluation de terrains et projets</strong> : risques et opportunites.</CmsText></li>
          <li><CmsText contentKey={"app.fr.consulting.page.6"}><strong>Structuration d&apos;operations</strong> : strategie achat, vente et developpement.</CmsText></li>
          <li><CmsText contentKey={"app.fr.consulting.page.7"}><strong>Optimisation de portefeuille</strong> : diversification et maximisation de valeur.</CmsText></li>
        </ul>
      </main>
      <FooterThree locale="fr" />
    </>
  );
}
