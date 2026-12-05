import type { ReactNode } from "react";
import Link from "next/link";
import HeaderTwo from "@/layouts/headers/HeaderTwo";
import FooterThree from "@/layouts/footers/FooterThree";
import Wrapper from "@/layouts/Wrapper";
import { CmsImage, CmsText } from "@/components/studio/SiteContent";
import { spanishEditorial, type EditorialKey } from "@/content/spanishEditorial";
import { pagePaths } from "@/lib/seo/routes";
import styles from "./editorial.module.css";

const labels: Record<EditorialKey, string> = {
  about: "Quiénes somos",
  services: "Servicios inmobiliarios",
  consulting: "Consultoría inmobiliaria",
};

function Text({ page, field, children }: { page: EditorialKey; field: string; children: ReactNode }) {
  return <CmsText contentKey={`editorial.${page}.${field}`}>{children}</CmsText>;
}

export default function SpanishEditorialPage({ page }: { page: EditorialKey }) {
  const content = spanishEditorial[page];
  return <Wrapper>
    <HeaderTwo style_2={true} />
    <main className={styles.page}>
      <div className={styles.intro}>
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Ruta de navegación"><Link href="/">Inicio</Link><span aria-hidden="true">/</span><span>{labels[page]}</span></nav>
          <p className={styles.eyebrow}><Text page={page} field="eyebrow">{content.eyebrow}</Text></p>
          <h1><Text page={page} field="title">{content.title}</Text></h1>
          <p className={styles.lead}><Text page={page} field="lead">{content.lead}</Text></p>
          <a className={styles.introLink} href="#contenido">Conoce cómo podemos acompañarte <span aria-hidden="true">↓</span></a>
        </div>
      </div>

      <div className={`${styles.container} ${styles.layout}`} id="contenido">
        <article className={styles.article} aria-label={labels[page]}>
          {content.introduction.map((text, index) => <p key={index}><Text page={page} field={`intro.${index}`}>{text}</Text></p>)}
          {content.sections.map(section => <section id={section.id} key={section.id} className={styles.section} aria-labelledby={`${page}-${section.id}`}>
            <h2 id={`${page}-${section.id}`}><Text page={page} field={`${section.id}.title`}>{section.title}</Text></h2>
            {section.paragraphs?.map((text, index) => <p key={index}><Text page={page} field={`${section.id}.p.${index}`}>{text}</Text></p>)}
            {section.items && (section.ordered
              ? <ol className={styles.steps}>{section.items.map(item => <li key={item.id}><h3><Text page={page} field={`${section.id}.${item.id}.title`}>{item.title}</Text></h3><p><Text page={page} field={`${section.id}.${item.id}.body`}>{item.text}</Text></p></li>)}</ol>
              : <ul className={styles.points}>{section.items.map(item => <li key={item.id}><h3><Text page={page} field={`${section.id}.${item.id}.title`}>{item.title}</Text></h3><p><Text page={page} field={`${section.id}.${item.id}.body`}>{item.text}</Text></p></li>)}</ul>)}
          </section>)}

          <section id="preguntas" className={styles.section} aria-labelledby={`${page}-preguntas`}>
            <h2 id={`${page}-preguntas`}>Preguntas frecuentes</h2>
            <div className={styles.questions}>{content.questions.map(item => <details key={item.id}>
              <summary><Text page={page} field={`faq.${item.id}.question`}>{item.question}</Text><span aria-hidden="true">+</span></summary>
              <p><Text page={page} field={`faq.${item.id}.answer`}>{item.answer}</Text></p>
            </details>)}</div>
          </section>
        </article>

        <aside className={styles.sidebar}>
          {page === "about" && <figure className={styles.portrait}>
            <CmsImage contentKey="editorial.about.portrait" src="/assets/images/agent/lourdes.jpeg" width={420} height={500} sizes="(max-width: 899px) 220px, 280px" alt="Ma. de Lourdes Cázares Arce, fundadora de LC Inmobiliaria" />
            <figcaption><strong>Ma. de Lourdes Cázares Arce</strong><span>Fundadora de LC Inmobiliaria</span></figcaption>
          </figure>}
          <nav className={styles.contents} aria-label="Contenido de esta página">
            <p>En esta página</p>
            {content.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
            <a href="#preguntas">Preguntas frecuentes</a>
          </nav>
          <div className={styles.sideContact}><p>¿Tienes una consulta?</p><a href="tel:+525541901756">55 4190 1756</a><span>Atención de LC Inmobiliaria</span></div>
        </aside>
      </div>

      <section className={`${styles.container} ${styles.contact}`} aria-labelledby={`${page}-contacto`}>
        <div><h2 id={`${page}-contacto`}><Text page={page} field="contact.title">{content.contactTitle}</Text></h2><p><Text page={page} field="contact.body">{content.contactText}</Text></p></div>
        <div className={styles.contactLinks}><a href="https://wa.me/5215541901756" target="_blank" rel="noopener noreferrer">Hablar por WhatsApp <span aria-hidden="true">↗</span></a><Link href={pagePaths.contact.es}>Ir a contacto</Link></div>
      </section>

      <nav className={`${styles.container} ${styles.related}`} aria-label="También te puede interesar">
        <p>Sigue explorando</p>
        <Link href={pagePaths.properties.es}>Explorar el catálogo <span aria-hidden="true">↗</span></Link>
        {(Object.keys(labels) as EditorialKey[]).filter(key => key !== page).map(key => <Link href={pagePaths[key].es} key={key}>{labels[key]} <span aria-hidden="true">↗</span></Link>)}
      </nav>
    </main>
    <FooterThree />
  </Wrapper>;
}
