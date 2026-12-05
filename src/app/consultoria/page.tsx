import HeaderTwo from "@/layouts/headers/HeaderTwo";
import FooterThree from "@/layouts/footers/FooterThree";
import Wrapper from "@/layouts/Wrapper";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("consulting", "es");
import { CmsText } from "@/components/studio/SiteContent";
export default function Consultoria() {
  return (
    <Wrapper><HeaderTwo style_2={true} /><main className="container pt-200 pb-120 px-4">
      <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.consultoria.page.1"}>Consultoría</CmsText></h1>

      <p className="mb-6"><CmsText contentKey={"app.consultoria.page.2"}>
        Además de nuestros servicios inmobiliarios, en <strong>LC Inmobiliaria</strong>
        ofrecemos <strong>consultoría estratégica</strong> para inversionistas y desarrolladores.
      </CmsText></p>

      <h2 className="text-2xl font-semibold mb-4"><CmsText contentKey={"app.consultoria.page.3"}>Áreas de consultoría</CmsText></h2>
      <ul className="list-disc list-inside space-y-3">
        <li><CmsText contentKey={"app.consultoria.page.4"}>
          📌 <strong>Análisis de mercado inmobiliario</strong> – 
          Estudios de viabilidad, tendencias y proyecciones de inversión.
        </CmsText></li>
        <li><CmsText contentKey={"app.consultoria.page.5"}>
          🏗 <strong>Evaluación de terrenos y proyectos</strong> – 
          Identificación de riesgos y oportunidades para desarrollos inmobiliarios.
        </CmsText></li>
        <li><CmsText contentKey={"app.consultoria.page.6"}>
          📑 <strong>Estructuración de proyectos</strong> – 
          Estrategias de compra, venta y desarrollo con enfoque de rentabilidad.
        </CmsText></li>
        <li><CmsText contentKey={"app.consultoria.page.7"}>
          📊 <strong>Optimización de portafolios de inversión</strong> – 
          Asesoría en diversificación y maximización del valor de activos inmobiliarios.
        </CmsText></li>
      </ul>

      <p className="mt-6"><CmsText contentKey={"app.consultoria.page.8"}>
        Nuestro compromiso es ofrecer a los inversionistas
        <strong> información precisa y estrategias claras</strong>
        que permitan tomar decisiones seguras y rentables en el mercado inmobiliario.
      </CmsText></p>
    </main><FooterThree /></Wrapper>
  );
}
