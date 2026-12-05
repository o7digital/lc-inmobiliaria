import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("services", "en");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function ServicesEn() {
  return (
    <>
      <HeaderFive locale="en" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.en.services.page.1"}>Services</CmsText></h1>

        <p className="mb-6"><CmsText contentKey={"app.en.services.page.2"}>
          At <strong>LC Inmobiliaria</strong>, we provide comprehensive solutions for clients
          who want to invest, buy, sell, or rent properties.
        </CmsText></p>

        <ul className="list-disc list-inside space-y-3">
          <li><CmsText contentKey={"app.en.services.page.3"}>
            <strong>Sales and rentals of residential and commercial properties</strong>:
            broad inventory tailored to each client.
          </CmsText></li>
          <li><CmsText contentKey={"app.en.services.page.4"}>
            <strong>Legal and administrative guidance</strong>: support for contracts, title
            deeds, and official procedures.
          </CmsText></li>
          <li><CmsText contentKey={"app.en.services.page.5"}>
            <strong>End-to-end transaction management</strong>: from property search to final signature.
          </CmsText></li>
          <li><CmsText contentKey={"app.en.services.page.6"}>
            <strong>Partnerships with trusted professionals</strong>: a strong network to expand opportunities.
          </CmsText></li>
          <li><CmsText contentKey={"app.en.services.page.7"}>
            <strong>Personalized support</strong>: close attention and follow-up at every stage.
          </CmsText></li>
        </ul>

        <p className="mt-6"><CmsText contentKey={"app.en.services.page.8"}>
          Our goal is for every client to find a <strong>trusted partner</strong> in us.
        </CmsText></p>
      </main>
      <FooterThree locale="en" />
    </>
  );
}
