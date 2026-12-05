import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";
import { CmsText } from "@/components/studio/SiteContent";
import Link from "next/link";
import { pagePaths } from "@/lib/seo/routes";

type InformationKey = "about" | "services" | "consulting" | "privacy" | "cookies";
type Information = { title: string; paragraphs: string[]; sections: { title: string; items: string[] }[] };
const content: Record<"pt" | "ru", Record<InformationKey, Information>> = {
  pt: {
    about: {
      title: "Sobre nós",
      paragraphs: ["Na LC Inmobiliaria, oferecemos um serviço baseado na confiança, na experiência e na transparência. Nossa fundadora, Ma. de Lourdes Cázares Arce, tem mais de 20 anos de experiência no setor imobiliário, com atuação em agências reconhecidas e como consultora independente.", "Ao longo dos anos, construímos parcerias estratégicas com profissionais de confiança para realizar negociações seguras e bem-sucedidas. Nosso compromisso é oferecer um serviço formal, transparente e responsável que proporcione tranquilidade aos clientes."],
      sections: [
        { title: "Nossa paixão", items: ["Ajudar nossos clientes a alcançar seus objetivos: encontrar a casa perfeita ou o imóvel ideal para seu negócio."] },
        { title: "Nossos valores", items: ["Confiança e acompanhamento próximo em cada negociação", "Processos claros e transparentes", "Mais de 20 anos de experiência comprovada", "Resultados positivos para nossos clientes"] },
      ],
    },
    services: {
      title: "Serviços",
      paragraphs: ["Na LC Inmobiliaria, oferecemos soluções completas para quem deseja investir, comprar, vender ou alugar imóveis. Nosso objetivo é ser um parceiro de confiança para cada cliente."],
      sections: [{ title: "Como podemos ajudar", items: ["Venda e aluguel de imóveis residenciais e comerciais, com opções adaptadas a cada cliente.", "Orientação jurídica e administrativa para contratos, escrituras e procedimentos oficiais.", "Gestão completa das negociações, da busca do imóvel à assinatura final.", "Parcerias com profissionais de confiança para ampliar as oportunidades.", "Atendimento personalizado e acompanhamento em todas as etapas."] }],
    },
    consulting: {
      title: "Consultoria imobiliária",
      paragraphs: ["Além da intermediação imobiliária, a LC Inmobiliaria oferece consultoria estratégica para investidores e incorporadores.", "Nosso compromisso é fornecer estratégias claras e informações confiáveis para apoiar decisões de investimento seguras e rentáveis."],
      sections: [{ title: "Áreas de consultoria", items: ["Análise do mercado imobiliário: estudos de viabilidade, tendências e projeções de investimento.", "Avaliação de terrenos e projetos: análise de riscos e oportunidades para empreendimentos.", "Estruturação de projetos: estratégias de aquisição, venda e desenvolvimento com foco na rentabilidade.", "Otimização de portfólio: orientação sobre diversificação e valorização dos ativos."] }],
    },
    privacy: {
      title: "Política de privacidade",
      paragraphs: ["Última atualização: outubro de 2025.", "Responsável pelo tratamento: LC INMOBILIARIA. E-mail: info@lc-inmobiliaria.com.mx."],
      sections: [{ title: "Finalidades do tratamento", items: ["Entrar em contato sobre nossos serviços imobiliários.", "Gerenciar operações de aluguel, compra e venda.", "Oferecer orientação personalizada em investimentos imobiliários.", "Cumprir obrigações legais e contratuais."] }, { title: "Contato sobre privacidade", items: ["Para dúvidas sobre o tratamento dos seus dados, escreva para privacidad@lc-inmobiliaria.com.mx."] }],
    },
    cookies: {
      title: "Política de cookies",
      paragraphs: ["Última atualização: outubro de 2025."],
      sections: [{ title: "O que são cookies?", items: ["Cookies são pequenos arquivos armazenados no seu dispositivo para melhorar sua experiência e analisar o uso do site."] }, { title: "Como gerenciar os cookies?", items: ["Você pode aceitar ou recusar os cookies opcionais no aviso do site e controlar os cookies nas configurações do seu navegador."] }, { title: "Contato", items: ["E-mail: info@lc-inmobiliaria.com.mx."] }],
    },
  },
  ru: {
    about: {
      title: "О нас",
      paragraphs: ["В LC Inmobiliaria мы строим свою работу на доверии, опыте и прозрачности. Основатель агентства Ma. de Lourdes Cázares Arce имеет более 20 лет опыта в сфере недвижимости, в том числе в известных агентствах и в качестве независимого консультанта.", "За годы работы мы создали сеть надёжных партнёров, которая помогает нам успешно и безопасно проводить сделки. Мы стремимся предоставлять прозрачные и ответственные услуги, чтобы наши клиенты чувствовали себя уверенно."],
      sections: [
        { title: "Наша цель", items: ["Помогать клиентам достигать своих целей: находить идеальный дом или подходящую недвижимость для бизнеса."] },
        { title: "Наши ценности", items: ["Доверие и поддержка на каждом этапе сделки", "Понятные и прозрачные процедуры", "Более 20 лет подтверждённого опыта", "Успешные результаты для наших клиентов"] },
      ],
    },
    services: {
      title: "Услуги",
      paragraphs: ["LC Inmobiliaria предлагает комплексные решения для инвестиций, покупки, продажи и аренды недвижимости. Мы стремимся стать надёжным партнёром для каждого клиента."],
      sections: [{ title: "Чем мы можем помочь", items: ["Продажа и аренда жилой и коммерческой недвижимости с учётом потребностей клиента.", "Юридическое и административное сопровождение: договоры, правоустанавливающие документы и официальные процедуры.", "Полное сопровождение сделки от поиска объекта до подписания документов.", "Сотрудничество с надёжными специалистами для расширения возможностей.", "Индивидуальный подход и поддержка на каждом этапе."] }],
    },
    consulting: {
      title: "Консультации по недвижимости",
      paragraphs: ["Помимо посреднических услуг, LC Inmobiliaria предлагает стратегические консультации инвесторам и застройщикам.", "Наша задача — предоставлять понятные стратегии и достоверную информацию для обоснованных и прибыльных инвестиционных решений."],
      sections: [{ title: "Направления консультаций", items: ["Анализ рынка недвижимости: оценка осуществимости, тенденций и инвестиционных перспектив.", "Оценка участков и проектов: анализ рисков и возможностей строительства.", "Структурирование проектов: стратегии приобретения, продажи и развития с учётом доходности.", "Оптимизация портфеля: рекомендации по диверсификации и повышению стоимости активов."] }],
    },
    privacy: {
      title: "Политика конфиденциальности",
      paragraphs: ["Последнее обновление: октябрь 2025 года.", "Оператор персональных данных: LC INMOBILIARIA. Электронная почта: info@lc-inmobiliaria.com.mx."],
      sections: [{ title: "Цели обработки данных", items: ["Связь с вами по вопросам услуг в сфере недвижимости.", "Оформление сделок аренды, покупки и продажи.", "Индивидуальные консультации по инвестициям в недвижимость.", "Выполнение правовых и договорных обязательств."] }, { title: "Вопросы конфиденциальности", items: ["По вопросам обработки ваших данных обращайтесь по адресу privacidad@lc-inmobiliaria.com.mx."] }],
    },
    cookies: {
      title: "Политика использования файлов cookie",
      paragraphs: ["Последнее обновление: октябрь 2025 года."],
      sections: [{ title: "Что такое файлы cookie?", items: ["Файлы cookie — небольшие файлы на вашем устройстве, которые помогают улучшать работу сайта и анализировать его использование."] }, { title: "Как управлять файлами cookie?", items: ["Вы можете принять или отклонить необязательные файлы cookie в уведомлении на сайте, а также управлять ими в настройках браузера."] }, { title: "Контакты", items: ["Электронная почта: info@lc-inmobiliaria.com.mx."] }],
    },
  },
};

export default function InformationPage({ locale, page }: { locale: "pt" | "ru"; page: InformationKey }) {
  const copy = content[locale][page];
  const key = `app.${locale}.${page}`;
  return <>
    <HeaderFive locale={locale} />
    <main className="container pt-200 xl-pt-150 pb-120">
      <h1 className="mb-40"><CmsText contentKey={key + ".title"}>{copy.title}</CmsText></h1>
      {copy.paragraphs.map((text, index) => <p key={index} className="mb-4"><CmsText contentKey={key + ".intro." + index}>{text}</CmsText></p>)}
      {copy.sections.map((section, index) => <section key={index} className="mt-40">
        <h2 className="fs-28 mb-20"><CmsText contentKey={key + ".section." + index}>{section.title}</CmsText></h2>
        <ul>{section.items.map((text, item) => <li key={item}><CmsText contentKey={`${key}.section.${index}.${item}`}>{text}</CmsText></li>)}</ul>
      </section>)}
      {(page === "privacy" || page === "cookies") && <p className="mt-40"><Link href={page === "privacy" ? pagePaths.cookies[locale] : pagePaths.privacy[locale]}>{content[locale][page === "privacy" ? "cookies" : "privacy"].title}</Link></p>}
    </main>
    <FooterThree locale={locale} />
  </>;
}
