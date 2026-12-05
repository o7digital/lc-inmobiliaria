import HeaderTwo from "@/layouts/headers/HeaderTwo";
import FooterThree from "@/layouts/footers/FooterThree";
import Wrapper from "@/layouts/Wrapper";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("services", "es");
import { CmsText } from "@/components/studio/SiteContent";
export default function Servicios() {
  return (
    <Wrapper><HeaderTwo style_2={true} /><main className="container pt-200 pb-120 px-4">
      <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.servicios.page.1"}>Servicios</CmsText></h1>

      <p className="mb-6"><CmsText contentKey={"app.servicios.page.2"}>
        En <strong>LC Inmobiliaria</strong> ofrecemos soluciones integrales
        para clientes que buscan invertir, comprar, vender o rentar propiedades.
      </CmsText></p>

      <ul className="list-disc list-inside space-y-3">
        <li><CmsText contentKey={"app.servicios.page.3"}>
          🏠 <strong>Venta y renta de inmuebles residenciales y comerciales</strong> – 
          Amplio catálogo de propiedades adaptadas a cada necesidad.
        </CmsText></li>
        <li><CmsText contentKey={"app.servicios.page.4"}>
          📑 <strong>Asesoría legal y administrativa</strong> – 
          Acompañamiento en contratos, escrituración y trámites oficiales.
        </CmsText></li>
        <li><CmsText contentKey={"app.servicios.page.5"}>
          📊 <strong>Gestión integral de operaciones</strong> – 
          Desde la búsqueda de propiedades hasta la firma final.
        </CmsText></li>
        <li><CmsText contentKey={"app.servicios.page.6"}>
          🤝 <strong>Alianzas con colegas de confianza</strong> – 
          Red de profesionales para ampliar las oportunidades de negocio.
        </CmsText></li>
        <li><CmsText contentKey={"app.servicios.page.7"}>
          🧭 <strong>Acompañamiento personalizado</strong> – 
          Atención cercana y seguimiento en cada etapa del proceso.
        </CmsText></li>
      </ul>

      <p className="mt-6"><CmsText contentKey={"app.servicios.page.8"}>
        Nuestro objetivo es que cada cliente encuentre en nosotros un
        <strong> aliado confiable</strong> para lograr sus metas inmobiliarias.
      </CmsText></p>
    </main><FooterThree /></Wrapper>
  );
}
