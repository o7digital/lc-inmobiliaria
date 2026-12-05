import HeaderTwo from "@/layouts/headers/HeaderTwo";
import FooterThree from "@/layouts/footers/FooterThree";
import Wrapper from "@/layouts/Wrapper";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("about", "es");
import { CmsText } from "@/components/studio/SiteContent";
export default function QuienesSomos() {
  return (
    <Wrapper><HeaderTwo style_2={true} /><main className="container pt-200 pb-120 px-4">
      <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.quienes-somos.page.1"}>Quiénes Somos</CmsText></h1>

      <p className="mb-4"><CmsText contentKey={"app.quienes-somos.page.2"}>
        En <strong>LC Inmobiliaria</strong> ofrecemos un servicio basado en la confianza,
        la experiencia y la transparencia. Nuestra fundadora,
        <strong> Ma. de Lourdes Cázares Arce</strong>, cuenta con más de
        <strong> 20 años de trayectoria en el sector inmobiliario</strong>,
        colaborando con diversas agencias reconocidas y consolidándose como asesora independiente.
      </CmsText></p>

      <p className="mb-4"><CmsText contentKey={"app.quienes-somos.page.3"}>
        A lo largo de los años hemos formado <strong>alianzas estratégicas con colegas de confianza</strong>,
        lo que nos ha permitido concretar operaciones seguras y exitosas.
        Nuestro compromiso es brindar un servicio responsable, formal y transparente,
        que garantice la tranquilidad de nuestros clientes en cada operación.
      </CmsText></p>

      <h2 className="text-2xl font-semibold mt-8 mb-4"><CmsText contentKey={"app.quienes-somos.page.4"}>Nuestra pasión</CmsText></h2>
      <p className="mb-4"><CmsText contentKey={"app.quienes-somos.page.5"}>
        Ayudar a las personas a alcanzar sus sueños: encontrar el <strong>hogar perfecto</strong>
        o la <strong>propiedad ideal para sus negocios</strong>.
      </CmsText></p>

      <h2 className="text-2xl font-semibold mt-8 mb-4"><CmsText contentKey={"app.quienes-somos.page.6"}>Valores que nos definen</CmsText></h2>
      <ul className="list-disc list-inside space-y-2">
        <li><CmsText contentKey={"app.quienes-somos.page.7"}>Confianza y cercanía en cada trato</CmsText></li>
        <li><CmsText contentKey={"app.quienes-somos.page.8"}>Trámites claros y transparentes</CmsText></li>
        <li><CmsText contentKey={"app.quienes-somos.page.9"}>Experiencia comprobada de más de 20 años</CmsText></li>
        <li><CmsText contentKey={"app.quienes-somos.page.10"}>Resultados exitosos para nuestros clientes</CmsText></li>
      </ul>
    </main><FooterThree /></Wrapper>
  );
}
