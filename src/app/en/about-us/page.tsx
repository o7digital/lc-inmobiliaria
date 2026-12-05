import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("about", "en");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function AboutUsEn() {
  return (
    <>
      <HeaderFive locale="en" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.en.about-us.page.1"}>About Us</CmsText></h1>

        <p className="mb-4"><CmsText contentKey={"app.en.about-us.page.2"}>
          At <strong>LC Inmobiliaria</strong>, we provide a service built on trust, experience,
          and transparency. Our founder, <strong>Ma. de Lourdes Cazares Arce</strong>, has over
          <strong> 20 years of experience in the real estate sector</strong>, working with
          renowned agencies and consolidating her career as an independent advisor.
        </CmsText></p>

        <p className="mb-4"><CmsText contentKey={"app.en.about-us.page.3"}>
          Over the years, we have built <strong>strategic partnerships with trusted colleagues</strong>,
          which allows us to close secure and successful transactions. Our commitment is to deliver
          a formal, transparent, and responsible service that gives clients peace of mind.
        </CmsText></p>

        <h2 className="text-2xl font-semibold mt-8 mb-4"><CmsText contentKey={"app.en.about-us.page.4"}>Our Passion</CmsText></h2>
        <p className="mb-4"><CmsText contentKey={"app.en.about-us.page.5"}>
          Helping people reach their goals: finding the <strong>perfect home</strong> or the
          <strong> ideal property for their business</strong>.
        </CmsText></p>

        <h2 className="text-2xl font-semibold mt-8 mb-4"><CmsText contentKey={"app.en.about-us.page.6"}>Our Core Values</CmsText></h2>
        <ul className="list-disc list-inside space-y-2">
          <li><CmsText contentKey={"app.en.about-us.page.7"}>Trust and close support in every transaction</CmsText></li>
          <li><CmsText contentKey={"app.en.about-us.page.8"}>Clear and transparent processes</CmsText></li>
          <li><CmsText contentKey={"app.en.about-us.page.9"}>More than 20 years of proven experience</CmsText></li>
          <li><CmsText contentKey={"app.en.about-us.page.10"}>Successful outcomes for our clients</CmsText></li>
        </ul>
      </main>
      <FooterThree locale="en" />
    </>
  );
}
