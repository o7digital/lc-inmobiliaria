import { CmsText } from "@/components/studio/SiteContent";
import ContactForm from "@/components/forms/ContactForm";
import { SiteLocale } from "@/types/siteLocale";

const ContactArea = ({ locale = "es" }: { locale?: SiteLocale }) => {
   const titleMap: Record<SiteLocale, string> = {
      es: "¿Preguntas? No dudes en contactarnos",
      en: "Questions? Feel free to contact us.",
      pt: "Dúvidas? Entre em contato conosco.",
      ru: "Есть вопросы? Свяжитесь с нами.",
      fr: "Des questions ? Contactez-nous sans hesitation.",
      it: "Domande? Contattaci senza esitazione.",
      de: "Fragen? Kontaktieren Sie uns gerne.",
   };

   return (
      <div className="contact-us mt-130 xl-mt-100 pt-80 lg-pt-60 pb-150 xl-pb-120">
         <div className="container">
            <div className="row">
               <div className="col-xxl-8 col-xl-9 col-lg-10 m-auto">
                  <div className="title-one text-center wow fadeInUp mb-50">
                     <h1 className="fs-36"><CmsText contentKey="contact.heading">{titleMap[locale]}</CmsText></h1>
                  </div>
                  <div className="form-style-one wow fadeInUp">
                     <ContactForm locale={locale} />
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default ContactArea
