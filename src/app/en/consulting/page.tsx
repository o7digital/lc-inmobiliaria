import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("consulting", "en");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function ConsultingEn() {
  return (
    <>
      <HeaderFive locale="en" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.en.consulting.page.1"}>Consulting</CmsText></h1>

        <p className="mb-6"><CmsText contentKey={"app.en.consulting.page.2"}>
          In addition to our brokerage services, <strong>LC Inmobiliaria</strong> offers
          <strong> strategic consulting</strong> for investors and developers.
        </CmsText></p>

        <h2 className="text-2xl font-semibold mb-4"><CmsText contentKey={"app.en.consulting.page.3"}>Consulting Areas</CmsText></h2>
        <ul className="list-disc list-inside space-y-3">
          <li><CmsText contentKey={"app.en.consulting.page.4"}>
            <strong>Real estate market analysis</strong>: feasibility studies, trends, and investment projections.
          </CmsText></li>
          <li><CmsText contentKey={"app.en.consulting.page.5"}>
            <strong>Land and project evaluation</strong>: risk and opportunity assessment for developments.
          </CmsText></li>
          <li><CmsText contentKey={"app.en.consulting.page.6"}>
            <strong>Project structuring</strong>: acquisition, sale, and development strategies focused on profitability.
          </CmsText></li>
          <li><CmsText contentKey={"app.en.consulting.page.7"}>
            <strong>Portfolio optimization</strong>: guidance on diversification and asset value maximization.
          </CmsText></li>
        </ul>

        <p className="mt-6"><CmsText contentKey={"app.en.consulting.page.8"}>
          We are committed to delivering <strong>clear strategies and reliable information</strong>
          so investors can make secure and profitable decisions.
        </CmsText></p>
      </main>
      <FooterThree locale="en" />
    </>
  );
}
