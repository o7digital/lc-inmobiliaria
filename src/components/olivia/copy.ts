import { SiteLocale } from "@/types/siteLocale";

type Copy = {
  assistant: string; open: string; close: string; online: string; offline: string; checking: string;
  welcome: string; consent: string; privacy: string; placeholder: string; send: string;
  thinking: string; error: string; contact: string; quick: string[];
};

export const oliviaCopy: Record<SiteLocale, Copy> = {
  es: {
    assistant: "Tu asistente inmobiliaria", open: "Hablar con Olivia IA", close: "Cerrar chat", online: "En línea", offline: "No disponible", checking: "Conectando…",
    welcome: "¡Hola! Soy Olivia, la asistente de LC Inmobiliaria. Te ayudo a encontrar una propiedad, conocer sus detalles o preparar una visita. ¿Qué estás buscando?",
    consent: "Acepto que LC Inmobiliaria procese y guarde esta conversación para atender mi consulta.", privacy: "Aviso de privacidad", placeholder: "¿En qué puedo ayudarte?", send: "Enviar",
    thinking: "Olivia está escribiendo…", error: "No pude responder. Conservamos tu pregunta para reintentar. También puedes contactar a LC por WhatsApp.", contact: "Hablar con una asesora", quick: ["¿Qué casas tienen en venta?", "Quiero visitar una propiedad", "¿Cuánto cuesta la casa de San Mateo?"],
  },
  en: {
    assistant: "Your real estate assistant", open: "Talk to Olivia AI", close: "Close chat", online: "Online", offline: "Unavailable", checking: "Connecting…",
    welcome: "Hello! I’m Olivia, LC Inmobiliaria’s assistant. I can help you find a property, explore its details or prepare for a viewing. What are you looking for?",
    consent: "I agree to LC Inmobiliaria processing and storing this conversation to answer my enquiry.", privacy: "Privacy notice", placeholder: "How can I help you?", send: "Send",
    thinking: "Olivia is typing…", error: "I couldn’t reply. Your question is ready to retry. You can also contact LC on WhatsApp.", contact: "Speak to an advisor", quick: ["Which houses are for sale?", "I would like a property viewing", "How much is the San Mateo house?"],
  },
  fr: {
    assistant: "Votre assistante immobilière", open: "Parler à Olivia IA", close: "Fermer le chat", online: "En ligne", offline: "Indisponible", checking: "Connexion…",
    welcome: "Bonjour ! Je suis Olivia, l’assistante de LC Inmobiliaria. Je vous aide à trouver un bien, découvrir ses caractéristiques ou préparer une visite. Que recherchez-vous ?",
    consent: "J’accepte que LC Inmobiliaria traite et conserve cette conversation pour répondre à ma demande.", privacy: "Confidentialité", placeholder: "Comment puis-je vous aider ?", send: "Envoyer",
    thinking: "Olivia écrit…", error: "La réponse est indisponible. Votre question reste prête à être renvoyée. Vous pouvez aussi contacter LC sur WhatsApp.", contact: "Parler à une conseillère", quick: ["Quelles maisons sont à vendre ?", "Je souhaite visiter un bien", "Quel est le prix de la maison de San Mateo ?"],
  },
  it: {
    assistant: "La tua assistente immobiliare", open: "Parla con Olivia IA", close: "Chiudi la chat", online: "Online", offline: "Non disponibile", checking: "Connessione…",
    welcome: "Ciao! Sono Olivia, l’assistente di LC Inmobiliaria. Ti aiuto a trovare un immobile, conoscerne i dettagli o preparare una visita. Cosa stai cercando?",
    consent: "Acconsento al trattamento e alla conservazione di questa conversazione da parte di LC Inmobiliaria per rispondere alla mia richiesta.", privacy: "Informativa sulla privacy", placeholder: "Come posso aiutarti?", send: "Invia",
    thinking: "Olivia sta scrivendo…", error: "La risposta non è disponibile. La tua domanda è pronta per riprovare. Puoi anche contattare LC su WhatsApp.", contact: "Parla con una consulente", quick: ["Quali case sono in vendita?", "Vorrei visitare un immobile", "Quanto costa la casa di San Mateo?"],
  },
  de: {
    assistant: "Ihre Immobilienassistentin", open: "Mit Olivia IA sprechen", close: "Chat schließen", online: "Online", offline: "Nicht verfügbar", checking: "Verbindung wird hergestellt…",
    welcome: "Hallo! Ich bin Olivia, die Assistentin von LC Inmobiliaria. Ich helfe Ihnen, eine Immobilie zu finden, ihre Details kennenzulernen oder eine Besichtigung vorzubereiten. Was suchen Sie?",
    consent: "Ich stimme zu, dass LC Inmobiliaria dieses Gespräch verarbeitet und speichert, um meine Anfrage zu beantworten.", privacy: "Datenschutz", placeholder: "Wie kann ich Ihnen helfen?", send: "Senden",
    thinking: "Olivia schreibt…", error: "Die Antwort ist gerade nicht verfügbar. Ihre Frage bleibt für einen neuen Versuch erhalten. Sie können LC auch über WhatsApp kontaktieren.", contact: "Mit einer Beraterin sprechen", quick: ["Welche Häuser stehen zum Verkauf?", "Ich möchte eine Immobilie besichtigen", "Was kostet das Haus in San Mateo?"],
  },
  pt: {
    assistant: "Sua assistente imobiliária", open: "Falar com a Olivia IA", close: "Fechar chat", online: "Online", offline: "Indisponível", checking: "Conectando…",
    welcome: "Olá! Sou a Olivia, assistente da LC Inmobiliaria. Posso ajudar você a encontrar um imóvel, conhecer seus detalhes ou preparar uma visita. O que está procurando?",
    consent: "Concordo que a LC Inmobiliaria processe e armazene esta conversa para responder à minha consulta.", privacy: "Política de privacidade", placeholder: "Como posso ajudar?", send: "Enviar",
    thinking: "A Olivia está escrevendo…", error: "Não foi possível responder. Sua pergunta está pronta para tentar novamente. Você também pode falar com a LC pelo WhatsApp.", contact: "Falar com uma consultora", quick: ["Quais casas estão à venda?", "Gostaria de visitar um imóvel", "Quanto custa a casa de San Mateo?"],
  },
  ru: {
    assistant: "Ваш помощник по недвижимости", open: "Поговорить с Olivia IA", close: "Закрыть чат", online: "В сети", offline: "Недоступно", checking: "Подключение…",
    welcome: "Здравствуйте! Я Оливия, помощник LC Inmobiliaria. Помогу найти недвижимость, узнать её характеристики или подготовиться к просмотру. Что вы ищете?",
    consent: "Я согласен на обработку и хранение этого разговора компанией LC Inmobiliaria для ответа на мой запрос.", privacy: "Конфиденциальность", placeholder: "Чем я могу помочь?", send: "Отправить",
    thinking: "Оливия печатает…", error: "Не удалось получить ответ. Ваш вопрос сохранён для повторной отправки. Вы также можете связаться с LC через WhatsApp.", contact: "Связаться с консультантом", quick: ["Какие дома продаются?", "Хочу посмотреть недвижимость", "Сколько стоит дом в San Mateo?"],
  },
};
