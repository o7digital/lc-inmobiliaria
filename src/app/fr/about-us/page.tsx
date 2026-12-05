import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("about", "fr");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function AboutUsFr() {
  return (
    <>
      <HeaderFive locale="fr" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.fr.about-us.page.1"}>A Propos</CmsText></h1>

        <p className="mb-4"><CmsText contentKey={"app.fr.about-us.page.2"}>
          Chez <strong>LC Inmobiliaria</strong>, nous offrons un service base sur la confiance,
          l&apos;experience et la transparence. Notre fondatrice, <strong>Ma. de Lourdes Cazares Arce</strong>,
          possede plus de <strong>20 ans d&apos;experience dans l&apos;immobilier</strong>.
        </CmsText></p>

        <p className="mb-4"><CmsText contentKey={"app.fr.about-us.page.3"}>
          Au fil des annees, nous avons construit des <strong>partenariats strategiques</strong>
          qui nous permettent de realiser des operations sures et efficaces.
        </CmsText></p>

        <h2 className="text-2xl font-semibold mt-8 mb-4"><CmsText contentKey={"app.fr.about-us.page.4"}>Notre Passion</CmsText></h2>
        <p className="mb-4"><CmsText contentKey={"app.fr.about-us.page.5"}>
          Aider nos clients a atteindre leurs objectifs : trouver le <strong>logement ideal</strong>
          ou le <strong>bien parfait pour leur activite</strong>.
        </CmsText></p>

        <h2 className="text-2xl font-semibold mt-8 mb-4"><CmsText contentKey={"app.fr.about-us.page.6"}>Nos Valeurs</CmsText></h2>
        <ul className="list-disc list-inside space-y-2">
          <li><CmsText contentKey={"app.fr.about-us.page.7"}>Confiance et accompagnement a chaque etape</CmsText></li>
          <li><CmsText contentKey={"app.fr.about-us.page.8"}>Processus clairs et transparents</CmsText></li>
          <li><CmsText contentKey={"app.fr.about-us.page.9"}>Plus de 20 ans d&apos;experience</CmsText></li>
          <li><CmsText contentKey={"app.fr.about-us.page.10"}>Resultats solides pour nos clients</CmsText></li>
        </ul>
      </main>
      <FooterThree locale="fr" />
    </>
  );
}
