import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { siteName } from "@/lib/site";

export const packageServices = ["development", "web-applications", "marketing", "combined"] as const;
export const team = [
  { name: "Carlos Lima", service: "development" },
  { name: "Catarina Ferreira", service: "marketing" },
] as const;

type Intro = { metaTitle: string; description: string; title: string; intro: string };
type Copy = {
  request: string;
  packages: Intro & {
    options: Record<typeof packageServices[number], { title: string; description: string }>;
    adSpend: string;
    other: string;
  };
  about: Intro & {
    profiles: Record<typeof team[number]["service"], { role: string; bio: string; link: string }>;
    together: string;
    example: string;
  };
  privacy: Intro & {
    sections: { title: string; text: string; link?: { label: string; url: string } }[];
    contact: string;
  };
};

const resend = "https://resend.com/security/gdpr/";
const cnpd = "https://www.cnpd.pt/cidadaos/participacoes/";

const content: Record<Locale, Copy> = {
  pt: {
    request: "Pedir proposta",
    packages: {
      metaTitle: "Pacotes de desenvolvimento e marketing digital",
      description: "Compare opções para criar um site, loja online ou aplicação, gerir o marketing mensal ou lançar uma campanha. Peça uma proposta à medida.",
      title: "pacotes",
      intro: "Escolha um ponto de partida. Orçamentamos cada projeto de acordo com o que precisa.",
      options: {
        development: { title: "Site ou loja online", description: "Design, desenvolvimento, SEO técnico e lançamento." },
        "web-applications": { title: "Aplicação à medida", description: "Um processo do seu negócio transformado numa ferramenta digital." },
        marketing: { title: "Marketing mensal", description: "Redes sociais, SEO ou gestão de anúncios, por canal." },
        combined: { title: "Página e campanha", description: "Uma página de contacto e uma campanha em Google ou Meta." },
      },
      adSpend: "A verba de anúncios é paga diretamente às plataformas.",
      other: "precisa de outra solução?",
    },
    about: {
      metaTitle: "Equipa de desenvolvimento e marketing digital",
      description: "Conheça o Carlos Lima e a Catarina Ferreira. Trabalhe diretamente com quem desenvolve o seu site ou aplicação e acompanha o seu marketing digital.",
      title: "a equipa",
      intro: "Somos o Carlos e a Catarina. Trabalhamos diretamente consigo, em português, espanhol ou inglês.",
      profiles: {
        development: {
          role: "Desenvolvimento",
          bio: "O Carlos começa por perceber como trabalha a sua equipa. Cria sites, lojas online e aplicações à medida e liga as ferramentas que já utiliza, desde o formulário de contacto ao sistema de gestão.",
          link: "Falar com o Carlos",
        },
        marketing: {
          role: "Marketing digital",
          bio: "A Catarina estuda o que os seus clientes procuram e onde os pode encontrar. Planeia conteúdos, trabalha o SEO e gere campanhas em Google e Meta. Analisa os pedidos recebidos para ajustar os próximos passos.",
          link: "Falar com a Catarina",
        },
      },
      together: "um projeto a dois",
      example: "Quer receber mais pedidos de orçamento? A Catarina prepara uma campanha para o público certo. O Carlos cria uma página que explica a oferta e encaminha os pedidos para a sua equipa. Pode contratar os dois serviços em conjunto ou em separado.",
    },
    privacy: {
      metaTitle: "Privacidade e dados de contacto",
      description: "Saiba que dados recebemos quando pede uma proposta, como os usamos e como pode falar connosco sobre a sua privacidade.",
      title: "privacidade",
      intro: `O Carlos Lima e a Catarina Ferreira tratam dos pedidos que envia à ${siteName}. Pode contactar-nos através do formulário ou responder a um dos nossos emails.`,
      sections: [
        {
          title: "Dados do pedido",
          text: "Para responder e preparar a proposta que nos pede, precisamos do nome, email, serviço e mensagem. Se ainda não souber qual é o serviço, escolha «Outro ou ainda por definir». Evite incluir dados sensíveis.",
        },
        {
          title: "Origem e segurança",
          text: "O email pode incluir o idioma, a página de origem e os parâmetros da campanha que o trouxe até nós. Usamos essa informação para perceber que canais geram pedidos. Usamos temporariamente o endereço IP para limitar envios abusivos. Não utilizamos cookies de publicidade.",
        },
        {
          title: "Envio e conservação",
          text: "O Resend envia o pedido para a caixa de email partilhada pelo Carlos e pela Catarina. O site não mantém uma base de dados de pedidos. Conservamos a correspondência enquanto for necessária para acompanhar o pedido, gerir o projeto e cumprir obrigações legais. O Resend processa dados nos Estados Unidos e descreve as garantias de transferência e os prazos de conservação na sua documentação.",
          link: { label: "Proteção de dados no Resend", url: resend },
        },
        {
          title: "Os seus direitos",
          text: "Pode pedir acesso, correção ou eliminação dos seus dados e, quando aplicável, pedir a limitação do tratamento, opor-se ao tratamento ou pedir a portabilidade dos dados. Para isso, escreva-nos a partir do email usado no pedido. Também pode apresentar queixa à autoridade de proteção de dados do seu país ou à CNPD em Portugal.",
          link: { label: "Apresentar queixa à CNPD", url: cnpd },
        },
      ],
      contact: "Contactar a equipa",
    },
  },
  es: {
    request: "Pedir presupuesto",
    packages: {
      metaTitle: "Paquetes de desarrollo y marketing digital",
      description: "Compara opciones para crear una web, tienda online o aplicación, gestionar el marketing mensual o lanzar una campaña. Pide un presupuesto a medida.",
      title: "paquetes",
      intro: "Elige un punto de partida. Preparamos un presupuesto a medida según las necesidades de tu proyecto.",
      options: {
        development: { title: "Web o tienda online", description: "Diseño, desarrollo, SEO técnico y lanzamiento." },
        "web-applications": { title: "Aplicación a medida", description: "Una herramienta digital para un proceso de tu negocio." },
        marketing: { title: "Marketing mensual", description: "Redes sociales, SEO o gestión de anuncios por canal." },
        combined: { title: "Página y campaña", description: "Una página de contacto y una campaña en Google o Meta." },
      },
      adSpend: "La inversión publicitaria se paga directamente a las plataformas.",
      other: "¿necesitas otra solución?",
    },
    about: {
      metaTitle: "Equipo de desarrollo y marketing digital",
      description: "Conoce a Carlos Lima y Catarina Ferreira. Trabaja directamente con quienes desarrollan tu web o aplicación y gestionan tu marketing digital.",
      title: "el equipo",
      intro: "Somos Carlos y Catarina. Trabajamos directamente contigo en español, portugués o inglés.",
      profiles: {
        development: {
          role: "Desarrollo",
          bio: "Carlos empieza por conocer la forma de trabajar de tu equipo. Crea webs, tiendas online y aplicaciones a medida y conecta las herramientas que ya utilizas, desde el formulario de contacto hasta el sistema de gestión.",
          link: "Hablar con Carlos",
        },
        marketing: {
          role: "Marketing digital",
          bio: "Catarina estudia qué buscan tus clientes y dónde encontrarlos. Planifica contenidos, trabaja el SEO y gestiona campañas en Google y Meta. Analiza las consultas recibidas para ajustar los próximos pasos.",
          link: "Hablar con Catarina",
        },
      },
      together: "un proyecto entre dos",
      example: "¿Quieres recibir más solicitudes de presupuesto? Catarina prepara una campaña dirigida a tu público. Carlos crea una página que explica la oferta y envía las solicitudes a tu equipo. Puedes contratar ambos servicios juntos o por separado.",
    },
    privacy: {
      metaTitle: "Privacidad y datos de contacto",
      description: "Descubre qué datos recibimos cuando pides un presupuesto, cómo los usamos y cómo contactar con nosotros para ejercer tus derechos.",
      title: "privacidad",
      intro: `Carlos Lima y Catarina Ferreira gestionan las solicitudes que envías a ${siteName}. Puedes contactarnos a través del formulario o responder a uno de nuestros correos.`,
      sections: [
        {
          title: "Datos de la solicitud",
          text: "Para responder y preparar el presupuesto que solicitas, necesitamos tu nombre, correo electrónico, servicio y mensaje. Si todavía no sabes qué servicio elegir, selecciona «Otro o por definir». Evita incluir datos sensibles.",
        },
        {
          title: "Origen y seguridad",
          text: "El correo puede incluir el idioma, la página de origen y los parámetros de la campaña por la que has llegado a nuestra web. Usamos estos datos para saber qué canales generan consultas. Usamos la dirección IP temporalmente para limitar los envíos abusivos. No utilizamos cookies publicitarias.",
        },
        {
          title: "Envío y conservación",
          text: "Resend envía la solicitud al buzón que comparten Carlos y Catarina. La web no guarda las solicitudes en una base de datos. Conservamos los correos mientras sean necesarios para atender tu solicitud, gestionar el proyecto y cumplir las obligaciones legales. Resend procesa datos en Estados Unidos y explica las garantías de transferencia y los plazos de conservación en su documentación.",
          link: { label: "Protección de datos en Resend", url: resend },
        },
        {
          title: "Tus derechos",
          text: "Puedes solicitar acceso, rectificación o supresión de tus datos y, cuando proceda, la limitación del tratamiento o la portabilidad de los datos, así como oponerte al tratamiento. Escríbenos desde la dirección de correo que utilizaste para la solicitud. También puedes presentar una reclamación ante la autoridad de protección de datos de tu país o ante la CNPD de Portugal.",
          link: { label: "Presentar una reclamación ante la CNPD", url: cnpd },
        },
      ],
      contact: "Contactar con el equipo",
    },
  },
  en: {
    request: "Request a quote",
    packages: {
      metaTitle: "Web development and digital marketing packages",
      description: "Explore options for your website, online shop, custom application, monthly marketing or campaign launch. Request a quote tailored to your business.",
      title: "packages",
      intro: "Choose a starting point. We’ll put together a quote based on what your project needs.",
      options: {
        development: { title: "Website or shop", description: "Design, development, technical SEO and launch." },
        "web-applications": { title: "Custom application", description: "A digital tool built around one of your business processes." },
        marketing: { title: "Monthly marketing", description: "Social media, SEO or ad management, priced per channel." },
        combined: { title: "Page and campaign", description: "A landing page with a contact form and a Google or Meta campaign." },
      },
      adSpend: "You pay the advertising platforms directly for ad spend.",
      other: "need something else?",
    },
    about: {
      metaTitle: "Meet our development and digital marketing team",
      description: "Meet Carlos Lima and Catarina Ferreira. Work directly with the people who build your website or application and manage your digital marketing.",
      title: "our team",
      intro: "We’re Carlos and Catarina. We work directly with you in English, Portuguese or Spanish.",
      profiles: {
        development: {
          role: "Development",
          bio: "Carlos starts by learning how your team works. He builds websites, online shops and custom applications, connecting the tools you already use, from your contact form to your customer management system.",
          link: "Talk to Carlos",
        },
        marketing: {
          role: "Digital marketing",
          bio: "Catarina looks at what your customers search for and where to reach them. She plans content, works on SEO and manages campaigns on Google and Meta. She reviews the enquiries you receive to decide what to adjust next.",
          link: "Talk to Catarina",
        },
      },
      together: "working together",
      example: "Want more customers to request a quote? Catarina plans a campaign to reach your audience. Carlos builds a page that explains your offer and sends enquiries to your team. You can hire us for either part or both.",
    },
    privacy: {
      metaTitle: "Privacy and contact information",
      description: "Learn what information we receive when you request a quote, how we use it and how to get in touch with us about your privacy.",
      title: "privacy",
      intro: `Carlos Lima and Catarina Ferreira handle enquiries sent to ${siteName}. You can reach us through our contact form or by replying to one of our emails.`,
      sections: [
        {
          title: "Your enquiry",
          text: "We need your name, email, selected service and message to reply and prepare the quote you requested. If you haven’t chosen a service yet, select “Other or still deciding”. Please avoid sharing sensitive information.",
        },
        {
          title: "Source and security",
          text: "The email may include your language, the page you came from and details of the campaign that brought you here. We use this information to understand which channels generate enquiries. We temporarily use your IP address to limit abusive submissions. We don’t use advertising cookies.",
        },
        {
          title: "Delivery and retention",
          text: "Resend delivers your enquiry to an inbox shared by Carlos and Catarina. This website has no database of enquiries. We keep correspondence for as long as needed to follow up, manage your project and meet legal obligations. Resend processes data in the United States and explains its transfer safeguards and retention periods in its documentation.",
          link: { label: "Data protection at Resend", url: resend },
        },
        {
          title: "Your rights",
          text: "You can ask to access, correct or delete your data. Where applicable, you can also request a restriction on processing, object to processing or request data portability. Contact us using the email address from your original enquiry. You can also lodge a complaint with your local data protection authority or the CNPD in Portugal.",
          link: { label: "File a complaint with the CNPD", url: cnpd },
        },
      ],
      contact: "Contact the team",
    },
  },
};

export function getSecondaryContent(locale: string) {
  if (!hasLocale(routing.locales, locale)) notFound();
  return { locale, ...content[locale] };
}
