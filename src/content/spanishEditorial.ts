export type EditorialKey = "about" | "services" | "consulting";
export type EditorialSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: { id: string; title: string; text: string }[];
  ordered?: boolean;
};
export type SpanishEditorial = {
  eyebrow: string;
  title: string;
  lead: string;
  introduction: string[];
  sections: EditorialSection[];
  questions: { id: string; question: string; answer: string }[];
  contactTitle: string;
  contactText: string;
};

export const spanishEditorial: Record<EditorialKey, SpanishEditorial> = {
  about: {
    eyebrow: "Quiénes somos · LC Inmobiliaria",
    title: "Experiencia inmobiliaria y atención cercana en Naucalpan",
    lead: "Comprar, vender o rentar una propiedad empieza por entender qué necesitas. En LC Inmobiliaria te acompañamos con una atención personal, información clara y especial atención a Jardines de San Mateo, Echegaray y otras zonas de Naucalpan de Juárez.",
    introduction: [
      "Detrás de cada búsqueda hay un proyecto distinto: una familia que necesita más espacio, un propietario que quiere vender su casa o una persona que busca un inmueble para su negocio. Nuestra labor es ayudarte a ordenar tus prioridades y avanzar con una visión clara de las opciones y de los siguientes pasos.",
    ],
    sections: [
      {
        id: "experiencia",
        title: "Un proyecto impulsado por más de 20 años de trayectoria",
        paragraphs: [
          "LC Inmobiliaria fue fundada por Ma. de Lourdes Cázares Arce, quien cuenta con más de 20 años de experiencia en el sector inmobiliario. Su trayectoria incluye la colaboración con distintas agencias y el desarrollo de su actividad como asesora independiente.",
          "Esa experiencia da forma a una manera de trabajar basada en escuchar, explicar y dar seguimiento. Buscamos que conozcas las características de una propiedad, puedas plantear tus dudas y entiendas qué información falta por confirmar antes de continuar con una operación.",
        ],
      },
      {
        id: "zonas",
        title: "Nuestro enfoque en San Mateo, Echegaray y Naucalpan",
        paragraphs: [
          "Jardines de San Mateo y Rincón de Echegaray forman parte de las zonas que trabajamos en Naucalpan de Juárez. Al orientar una búsqueda, consideramos aspectos concretos como la distribución de la casa, el jardín, los estacionamientos, las vías de acceso y la cercanía a los servicios que cada cliente utiliza.",
          "También atendemos proyectos relacionados con Miguel Hidalgo y otras zonas de la Ciudad de México, Loma de Valle Escondido, Cuautitlán y Aguascalientes. El tipo de inmueble y las opciones publicadas varían según la zona; por eso es útil conversar primero sobre tu ubicación, presupuesto y objetivo.",
        ],
      },
      {
        id: "valores",
        title: "Qué puedes esperar de nuestra atención",
        items: [
          { id: "escucha", title: "Escucha y cercanía", text: "Partimos de tus necesidades: vivir, vender, rentar o evaluar una oportunidad. Una casa para tu día a día requiere una conversación distinta a la de una oficina o una bodega para tu actividad." },
          { id: "claridad", title: "Información comprensible", text: "Damos importancia a explicar los datos del inmueble, las condiciones anunciadas y los puntos por revisar. Si una característica necesita confirmación, la tratamos como una pregunta pendiente." },
          { id: "seguimiento", title: "Seguimiento durante el proceso", text: "Te acompañamos en las consultas, la coordinación de visitas y la comunicación entre las partes, de acuerdo con el alcance de la operación." },
          { id: "colaboracion", title: "Colaboración con colegas de confianza", text: "Las alianzas profesionales permiten ampliar la búsqueda y coordinar apoyos cuando un caso lo requiere. Los servicios y la intervención de otros especialistas se revisan según cada proyecto." },
        ],
      },
      {
        id: "primer-contacto",
        title: "Cómo comenzar a trabajar con nosotros",
        paragraphs: [
          "Cuéntanos qué buscas y en qué etapa te encuentras. Si quieres comprar o rentar, comparte la zona, tu presupuesto aproximado y las características que consideras indispensables. Si deseas vender o poner un inmueble en renta, indícanos su ubicación y sus datos principales.",
          "A partir de esa conversación podemos orientarte hacia el catálogo, explicar nuestros servicios de intermediación o revisar si necesitas una consulta más específica. La disponibilidad de una propiedad y las condiciones de una visita se confirman directamente con la agencia.",
        ],
      },
    ],
    questions: [
      { id: "tipo", question: "¿Qué tipos de propiedades trabaja LC Inmobiliaria?", answer: "Trabajamos con inmuebles residenciales y comerciales. El catálogo reúne anuncios de casas, terrenos, oficinas y bodegas en venta o renta. Cada ficha indica el tipo de operación, las características y las fotografías del inmueble." },
      { id: "zonas", question: "¿Puedo consultar si mi propiedad está fuera de Naucalpan?", answer: "Sí. Además de nuestro enfoque en Naucalpan y San Mateo, puedes consultarnos por proyectos en las demás zonas que atendemos. Revisaremos contigo la ubicación y el tipo de operación para confirmar cómo podemos acompañarte." },
      { id: "contacto", question: "¿Cómo puedo contactar a la agencia?", answer: "Puedes llamar al +52 55 4190 1756, escribir por WhatsApp o utilizar la página de contacto. Si preguntas por un anuncio, comparte su enlace para que podamos identificar el inmueble y revisar tu consulta." },
    ],
    contactTitle: "Conversemos sobre tu próximo paso",
    contactText: "Ya sea para buscar una casa en San Mateo, vender en Naucalpan o consultar por otro inmueble, empieza contándonos qué necesitas.",
  },
  services: {
    eyebrow: "Servicios · Compra, venta y renta",
    title: "Servicios inmobiliarios en Naucalpan y San Mateo",
    lead: "Te acompañamos para comprar, vender o rentar inmuebles residenciales y comerciales. Organizamos la búsqueda, la presentación de la propiedad y el seguimiento de la operación según las necesidades de cada cliente.",
    introduction: [
      "Nuestro enfoque principal está en Naucalpan de Juárez, especialmente Jardines de San Mateo y Echegaray. También puedes consultarnos por inmuebles en Miguel Hidalgo, otras zonas de CDMX, Loma de Valle Escondido, Cuautitlán y Aguascalientes.",
    ],
    sections: [
      {
        id: "compra",
        title: "Acompañamiento para comprar una propiedad",
        paragraphs: [
          "Una búsqueda útil comienza con prioridades claras. Revisamos contigo el presupuesto aproximado, la zona, el uso del inmueble y los espacios que necesitas. Para una casa pueden ser importantes las recámaras, el jardín o una distribución de un solo piso; para una oficina, los accesos y la distribución interior.",
          "Te ayudamos a consultar las opciones publicadas, reunir preguntas y coordinar visitas. Durante ese proceso puedes comparar los datos de las fichas con lo que observas en el inmueble y solicitar la información adicional que necesites antes de tomar una decisión.",
        ],
      },
      {
        id: "venta",
        title: "Apoyo para vender tu casa o inmueble",
        paragraphs: [
          "Si eres propietario, empezamos por conocer la ubicación, el estado y las características del inmueble, así como tu objetivo de venta. Esa información sirve para preparar su presentación y conversar sobre las condiciones con las que deseas ofrecerlo.",
          "El acompañamiento puede incluir la organización de la información descriptiva y las fotografías, la publicación del anuncio, la atención a consultas y la coordinación de visitas. El alcance del servicio, los honorarios y las condiciones de colaboración se acuerdan antes de comenzar.",
        ],
      },
      {
        id: "renta",
        title: "Intermediación para rentar o poner una propiedad en renta",
        paragraphs: [
          "Para quien busca rentar, es importante conocer el monto anunciado, la distribución, la ubicación y las condiciones que deban consultarse con el propietario. Te orientamos para identificar opciones y plantear esas preguntas antes de organizar una visita.",
          "Si quieres ofrecer tu propiedad en renta, podemos revisar contigo los datos necesarios para anunciarla y atender a las personas interesadas. Los requisitos, los plazos y las condiciones de contratación se confirman para cada caso; no se presuponen a partir de otros anuncios.",
        ],
      },
      {
        id: "documentacion",
        title: "Seguimiento documental y coordinación de la operación",
        paragraphs: [
          "La compraventa o renta requiere ordenar información y mantener una comunicación clara entre las partes. Nuestro acompañamiento contempla dar seguimiento a los documentos y a los pasos que se definan para la operación.",
          "Cuando intervienen una notaría u otros especialistas, se coordina con ellos la revisión que corresponda. Los trámites, los costos y los tiempos dependen de las características del caso y se confirman con los responsables de cada servicio.",
        ],
      },
      {
        id: "proceso",
        title: "Así organizamos el acompañamiento",
        ordered: true,
        items: [
          { id: "objetivo", title: "Conocer tu objetivo", text: "Conversamos sobre la zona, el tipo de inmueble, el presupuesto o las condiciones de la propiedad que quieres ofrecer." },
          { id: "informacion", title: "Reunir la información", text: "Identificamos los datos disponibles y las preguntas pendientes para preparar una búsqueda o la presentación del inmueble." },
          { id: "visitas", title: "Coordinar consultas y visitas", text: "Organizamos la comunicación y los recorridos que se acuerden, confirmando previamente la disponibilidad." },
          { id: "seguimiento", title: "Dar seguimiento a los acuerdos", text: "Acompañamos los siguientes pasos conforme al servicio contratado y a la intervención de los profesionales que correspondan." },
        ],
      },
    ],
    questions: [
      { id: "venta", question: "¿Qué información conviene compartir para vender mi casa en Naucalpan?", answer: "Puedes comenzar con la ubicación, el tipo de propiedad, las superficies de terreno y construcción, el número de recámaras y estacionamientos, su estado general y algunas fotografías. En la primera conversación revisaremos qué otros datos hacen falta para preparar el servicio." },
      { id: "visita", question: "¿Cómo solicito una visita a una propiedad?", answer: "Envíanos el enlace del anuncio o el nombre de la zona y la propiedad que te interesa. Comparte tus horarios posibles para consultar la disponibilidad y acordar la visita con las personas involucradas." },
      { id: "honorarios", question: "¿Cuáles son los honorarios y qué incluye el servicio?", answer: "El alcance y los honorarios se definen de acuerdo con el inmueble y la operación. Antes de iniciar, solicita que se precisen las actividades incluidas, las condiciones de colaboración y los servicios adicionales que pudieran requerirse." },
      { id: "consultoria", question: "¿Puedo pedir asesoría antes de iniciar una compra o venta?", answer: "Sí. Si necesitas ordenar alternativas o revisar un proyecto antes de iniciar una operación, consulta nuestra página de consultoría inmobiliaria y cuéntanos qué decisión quieres preparar." },
    ],
    contactTitle: "¿Buscas una propiedad o quieres ofrecer la tuya?",
    contactText: "Comparte la zona y el tipo de operación. Podemos orientarte hacia los anuncios publicados o conversar sobre el servicio que necesitas.",
  },
  consulting: {
    eyebrow: "Consultoría · Información para decidir",
    title: "Consultoría inmobiliaria en Naucalpan y San Mateo",
    lead: "Antes de comprar, vender o desarrollar un proyecto, conviene ordenar la información y las preguntas que pueden cambiar una decisión. En LC Inmobiliaria ofrecemos orientación para revisar alternativas y definir los siguientes pasos de tu proyecto inmobiliario.",
    introduction: [
      "Acompañamos consultas de propietarios, inversionistas y desarrolladores a partir de una pregunta concreta: qué tipo de inmueble buscas, qué objetivo tienes o qué aspectos necesitas estudiar de una oportunidad. El alcance del análisis y la información necesaria se acuerdan antes de comenzar.",
    ],
    sections: [
      {
        id: "cuando",
        title: "¿En qué momento puede ser útil una consulta?",
        paragraphs: [
          "Puede ser un primer paso si estás comparando zonas, quieres preparar la comercialización de una propiedad o necesitas ordenar un proyecto antes de buscar un inmueble. También permite identificar qué información está disponible y qué temas requieren la intervención de otros profesionales.",
          "Nuestro enfoque local considera Naucalpan de Juárez, Jardines de San Mateo y Echegaray. Según el proyecto, también puedes consultar por inmuebles en Miguel Hidalgo y otras zonas de CDMX, Loma de Valle Escondido, Cuautitlán o Aguascalientes.",
        ],
      },
      {
        id: "mercado",
        title: "Contexto de mercado y comparación de alternativas",
        paragraphs: [
          "Revisar opciones implica mirar más que el precio anunciado. La ubicación, las superficies, la distribución, el estado de conservación y el tipo de operación ayudan a comprender por qué dos inmuebles pueden responder a necesidades distintas.",
          "Una consulta puede ayudarte a organizar esos criterios y formular preguntas para las visitas o para la conversación con un propietario. El precio de un anuncio es una referencia de oferta; las condiciones de una operación concreta deben confirmarse con las partes involucradas.",
        ],
      },
      {
        id: "terrenos",
        title: "Orientación sobre terrenos y proyectos inmobiliarios",
        paragraphs: [
          "Si tu proyecto está relacionado con un terreno o un posible desarrollo, comenzamos por entender el uso que tienes en mente, la ubicación y los datos disponibles. A partir de esa información se puede delimitar qué aspectos conviene estudiar y con qué profesionales revisar los puntos pendientes.",
          "La revisión comercial de una oportunidad no sustituye los estudios técnicos ni las verificaciones que necesite el proyecto. Si hacen falta análisis de otro tipo, se debe confirmar quién los realizará, qué incluirán y cuáles serán sus condiciones.",
        ],
      },
      {
        id: "estrategia",
        title: "Una estrategia acorde con tu objetivo",
        paragraphs: [
          "Para un propietario, la prioridad puede ser preparar una venta o una renta. Para quien busca invertir, puede ser comparar el tipo de inmueble y la zona, o entender mejor la información disponible antes de profundizar en una alternativa. Cada situación requiere un enfoque distinto.",
          "Podemos conversar sobre esos objetivos y sobre cómo ordenar las opciones de compra, venta o desarrollo. La finalidad es establecer criterios de comparación, identificar los temas pendientes y definir qué pasos conviene preparar antes de avanzar.",
        ],
      },
      {
        id: "portafolio",
        title: "Revisión de un portafolio de inmuebles",
        paragraphs: [
          "Si cuentas con varios inmuebles, la consulta puede enfocarse en ordenar sus características, sus usos y su situación comercial. Esto permite plantear qué propiedades necesitan una revisión más detallada, qué información hace falta y qué proyectos quieres priorizar.",
          "La orientación se adapta a tus objetivos y a los datos disponibles de cada activo. El tipo de análisis y la participación de otros especialistas se definen según las preguntas que quieras resolver.",
        ],
      },
      {
        id: "preparar",
        title: "Cómo preparar tu primera consulta",
        items: [
          { id: "decision", title: "La decisión que quieres tomar", text: "Explica si buscas comprar, vender, rentar, comparar zonas o estudiar una oportunidad específica." },
          { id: "zona", title: "La zona y el tipo de inmueble", text: "Indica la ubicación que te interesa y si se trata de una casa, terreno, oficina, bodega u otro proyecto." },
          { id: "datos", title: "La información que ya tienes", text: "Puedes compartir el enlace de un anuncio, fotografías, datos descriptivos o las preguntas que te hayan surgido." },
          { id: "alcance", title: "Lo que necesitas aclarar", text: "Identifica tus dudas principales para acordar un alcance útil y confirmar qué información adicional se necesita." },
        ],
      },
    ],
    questions: [
      { id: "diferencia", question: "¿Qué diferencia hay entre consultoría e intermediación inmobiliaria?", answer: "La consultoría se centra en preparar una decisión, ordenar información y revisar alternativas. La intermediación acompaña una operación concreta de compra, venta o renta. Una consulta inicial permite definir cuál de esos servicios responde mejor a tu caso." },
      { id: "avaluo", question: "¿La consultoría incluye un avalúo formal o estudios técnicos?", answer: "El alcance se acuerda para cada proyecto. Si necesitas un avalúo formal, un estudio técnico o una revisión especializada, debe confirmarse su contratación con el profesional responsable. No se consideran incluidos sin haberlo establecido previamente." },
      { id: "rendimiento", question: "¿Se puede garantizar la rentabilidad de una inversión?", answer: "No. Una consulta puede ayudar a comprender la información disponible y los temas pendientes, pero no garantiza ingresos, plusvalía ni un precio de venta futuro. Las condiciones del inmueble y del mercado pueden cambiar." },
    ],
    contactTitle: "Cuéntanos qué decisión necesitas preparar",
    contactText: "Comparte tu objetivo, la ubicación y tus dudas principales. Revisaremos contigo el tipo de orientación y el alcance que puede tener la consulta.",
  },
};
