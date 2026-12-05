"use client"
import { CmsText } from "@/components/studio/SiteContent";
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { SiteLocale } from "@/types/siteLocale";

interface FormData {
   user_name: string;
   user_email: string;
   message: string;
}

const ContactForm = ({ locale = "es" }: { locale?: SiteLocale }) => {
   const copyMap: Record<SiteLocale, { sent: string; title: string; name: string; namePlaceholder: string; email: string; emailPlaceholder: string; messagePlaceholder: string; button: string }> = {
      es: {
         sent: "Mensaje enviado correctamente",
         title: "Enviar Mensaje",
         name: "Nombre*",
         namePlaceholder: "Tu Nombre*",
         email: "Correo Electrónico*",
         emailPlaceholder: "Tu Correo Electrónico*",
         messagePlaceholder: "Tu mensaje*",
         button: "Enviar Mensaje",
      },
      en: {
         sent: "Message sent successfully",
         title: "Send Message",
         name: "Name*",
         namePlaceholder: "Your Name*",
         email: "Email*",
         emailPlaceholder: "Your Email*",
         messagePlaceholder: "Your message*",
         button: "Send Message",
      },
      pt: {
        "sent": "Mensagem enviada com sucesso",
        "title": "Enviar mensagem",
        "name": "Nome*",
        "namePlaceholder": "Seu nome*",
        "email": "E-mail*",
        "emailPlaceholder": "Seu e-mail*",
        "messagePlaceholder": "Sua mensagem*",
        "button": "Enviar mensagem"
      },
      ru: {
        "sent": "Сообщение отправлено",
        "title": "Отправить сообщение",
        "name": "Имя*",
        "namePlaceholder": "Ваше имя*",
        "email": "Электронная почта*",
        "emailPlaceholder": "Ваша электронная почта*",
        "messagePlaceholder": "Ваше сообщение*",
        "button": "Отправить сообщение"
      },
      fr: {
         sent: "Message envoye avec succes",
         title: "Envoyer un Message",
         name: "Nom*",
         namePlaceholder: "Votre nom*",
         email: "E-mail*",
         emailPlaceholder: "Votre e-mail*",
         messagePlaceholder: "Votre message*",
         button: "Envoyer",
      },
      it: {
         sent: "Messaggio inviato con successo",
         title: "Invia Messaggio",
         name: "Nome*",
         namePlaceholder: "Il tuo nome*",
         email: "Email*",
         emailPlaceholder: "La tua email*",
         messagePlaceholder: "Il tuo messaggio*",
         button: "Invia Messaggio",
      },
      de: {
         sent: "Nachricht erfolgreich gesendet",
         title: "Nachricht senden",
         name: "Name*",
         namePlaceholder: "Ihr Name*",
         email: "E-Mail*",
         emailPlaceholder: "Ihre E-Mail*",
         messagePlaceholder: "Ihre Nachricht*",
         button: "Nachricht senden",
      },
   };
   const copy = copyMap[locale];
   const validation = {
      es: { required: "Este campo es obligatorio.", email: "Introduce un correo electrónico válido." },
      en: { required: "This field is required.", email: "Enter a valid email address." },
      fr: { required: "Ce champ est obligatoire.", email: "Saisissez une adresse e-mail valide." },
      it: { required: "Questo campo è obbligatorio.", email: "Inserisci un indirizzo email valido." },
      de: { required: "Dieses Feld ist erforderlich.", email: "Geben Sie eine gültige E-Mail-Adresse ein." },
      pt: { required: "Este campo é obrigatório.", email: "Informe um endereço de e-mail válido." },
      ru: { required: "Обязательное поле.", email: "Введите корректный адрес электронной почты." },
   }[locale];
   const schema = yup.object({
      user_name: yup.string().required(validation.required),
      user_email: yup.string().required(validation.required).email(validation.email),
      message: yup.string().required(validation.required),
   }).required();
   const { register, handleSubmit, reset, formState: { errors }, } = useForm<FormData>({
      resolver: yupResolver(schema),
   });

   const form = useRef<HTMLFormElement>(null);

   const sendEmail = (_data: FormData) => {
      if (form.current) {
         emailjs.sendForm("service_070078r", "template_lojvsvb", form.current, "mtLgOuG25NnIwGeKm")
            .then((result) => {
               toast(copy.sent, {
                  position: "top-center",
               });
               reset();
               console.log(result.text);
            }, (error) => {
               console.log(error.text);
            });
      } else {
         console.error("Form reference is null");
      }
   };

   return (
      <form ref={form} onSubmit={handleSubmit(sendEmail)}>
         <h3><CmsText contentKey="contact.form-title">{copy.title}</CmsText></h3>
         <div className="messages"></div>
         <div className="row controls">
            <div className="col-12">
               <div className="input-group-meta form-group mb-30">
                  <label htmlFor="contact-name">{copy.name}</label>
                  <input
                     id="contact-name"
                     type="text"
                     {...register("user_name")}
                     name="user_name"
                     placeholder={copy.namePlaceholder}
                  />
                  <p className="form_error">{errors.user_name?.message}</p>
               </div>
            </div>
            <div className="col-12">
               <div className="input-group-meta form-group mb-40">
                  <label htmlFor="contact-email">{copy.email}</label>
                  <input
                     id="contact-email"
                     type="email"
                     {...register("user_email")}
                     placeholder={copy.emailPlaceholder}
                     name="user_email"
                  />
                  <p className="form_error">{errors.user_email?.message}</p>
               </div>
            </div>
            <div className="col-12">
               <div className="input-group-meta form-group mb-35">
                  <textarea
                     aria-label={copy.messagePlaceholder}
                     {...register("message")}
                     placeholder={copy.messagePlaceholder}
                     rows={6}
                  ></textarea>
                  <p className="form_error">{errors.message?.message}</p>
               </div>
            </div>
            <div className="col-12">
               <button type="submit" className="btn-nine text-uppercase rounded-3 fw-normal w-100">
                  {copy.button}
               </button>
            </div>
         </div>
      </form>
   )
}

export default ContactForm
