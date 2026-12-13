import type { Locale } from "@/i18n/routing";

type ServiceSummary = {
  title: string;
  short: string;
  seoTitle: string;
  seoDescription: string;
  /** Only needed where the public URL differs from the stable service ID. */
  slug?: string;
};

export type ServiceGroup = "development" | "marketing";

type CatalogueEntry = {
  slug: string;
  group: ServiceGroup;
  image: string;
} & Record<Locale, ServiceSummary>;

// The service ID is also the form value. Keep the original PT and EN URLs
// for established services. The extended service copy stays on the server.
const catalogue = [
  {
    slug: "sites-landing-pages",
    group: "development",
    image: "/images/editorial/capability-web-digital.webp",
    pt: {
      title: "Sites e landing pages",
      short: "Um site para apresentar a empresa ou uma página dedicada à próxima campanha.",
      seoTitle: "Criação de sites e landing pages para empresas",
      seoDescription: "Criamos sites institucionais e landing pages para PME, com design adaptado a telemóvel, SEO técnico e formulários de contacto.",
    },
    es: {
      slug: "paginas-web-y-landing-pages",
      title: "Páginas web y landing pages",
      short: "Una web para presentar tu empresa o una página para tu próxima campaña.",
      seoTitle: "Diseño de páginas web y landing pages para empresas",
      seoDescription: "Diseñamos webs corporativas y landing pages para pymes, con una experiencia adaptada al móvil, SEO técnico y formularios de contacto.",
    },
    en: {
      title: "Websites and landing pages",
      short: "A website for your business or a dedicated page for your next campaign.",
      seoTitle: "Website and landing page development for businesses",
      seoDescription: "We build company websites and landing pages for small and medium-sized businesses, with mobile layouts, technical SEO and enquiry forms.",
    },
  },
  {
    slug: "ecommerce",
    group: "development",
    image: "/images/editorial/capability-commerce-digital.webp",
    pt: {
      title: "Lojas online",
      short: "Da escolha de um produto à entrega, desenhamos todo o percurso de compra.",
      seoTitle: "Criação de lojas online e comércio eletrónico",
      seoDescription: "Desenvolvemos lojas online com catálogo, pagamentos, envios e gestão de encomendas. Planeamos a migração de lojas existentes.",
    },
    es: {
      slug: "tiendas-online",
      title: "Tiendas online",
      short: "Diseñamos el proceso de compra, desde la selección del producto hasta la entrega.",
      seoTitle: "Creación de tiendas online y comercio electrónico",
      seoDescription: "Creamos tiendas online con catálogo, pagos, envíos y gestión de pedidos. También planificamos la migración de tu tienda actual.",
    },
    en: {
      title: "Online stores",
      short: "A clear buying journey from product selection to delivery.",
      seoTitle: "Ecommerce website design and development",
      seoDescription: "We build online stores with product catalogues, payments, shipping and order management. We can also plan your store migration.",
    },
  },
  {
    slug: "web-applications",
    group: "development",
    image: "/images/editorial/cta-laptop-digital.webp",
    pt: {
      title: "Aplicações web à medida",
      short: "Portais de cliente e ferramentas de gestão para processos que já não cabem numa folha de cálculo.",
      seoTitle: "Desenvolvimento de aplicações web e software à medida",
      seoDescription: "Criamos software à medida para empresas, desde portais de cliente a aplicações de gestão com permissões, relatórios e integrações.",
    },
    es: {
      slug: "aplicaciones-web-a-medida",
      title: "Aplicaciones web a medida",
      short: "Portales de clientes y herramientas de gestión para cuando se queda corta la hoja de cálculo.",
      seoTitle: "Desarrollo de aplicaciones web y software a medida",
      seoDescription: "Creamos software a medida para empresas, desde portales de clientes hasta aplicaciones de gestión con permisos, informes e integraciones.",
    },
    en: {
      title: "Custom web applications",
      short: "Customer portals and internal tools for teams that have outgrown spreadsheets.",
      seoTitle: "Custom web applications and business software",
      seoDescription: "We develop bespoke software for businesses, from customer portals to internal tools with access controls, reporting and integrations.",
    },
  },
  {
    slug: "mobile-apps",
    group: "development",
    image: "/images/editorial/capability-product-digital.webp",
    pt: {
      title: "Aplicações móveis",
      short: "Apps para clientes e equipas que trabalham longe da secretária.",
      seoTitle: "Desenvolvimento de aplicações móveis iOS e Android",
      seoDescription: "Criamos aplicações para iOS e Android, com protótipos, ligação aos seus sistemas, testes em dispositivos e apoio na publicação.",
    },
    es: {
      slug: "aplicaciones-moviles",
      title: "Aplicaciones móviles",
      short: "Apps para clientes y equipos que trabajan fuera de la oficina.",
      seoTitle: "Desarrollo de aplicaciones móviles iOS y Android",
      seoDescription: "Desarrollamos apps para iOS y Android, con prototipos, integración con tus sistemas, pruebas en dispositivos y apoyo en la publicación.",
    },
    en: {
      title: "Mobile apps",
      short: "Apps for customers on the move and teams working in the field.",
      seoTitle: "Mobile app development for iOS and Android",
      seoDescription: "We design, build and test iOS and Android apps, connect them to your business systems and help you prepare for store submission.",
    },
  },
  {
    slug: "integrations-apis",
    group: "development",
    image: "/images/editorial/capability-strategy-digital.webp",
    pt: {
      title: "Integrações e APIs",
      short: "Ligamos as ferramentas que usa para evitar a introdução repetida de dados.",
      seoTitle: "Integração de sistemas e desenvolvimento de APIs",
      seoDescription: "Ligamos lojas online, CRM, ERP e plataformas de pagamento através de APIs. Automatizamos a troca de dados e o acompanhamento de erros.",
    },
    es: {
      slug: "integraciones-y-apis",
      title: "Integraciones y API",
      short: "Conectamos tus herramientas para evitar que tengas que introducir los mismos datos varias veces.",
      seoTitle: "Integración de sistemas y desarrollo de APIs",
      seoDescription: "Conectamos tiendas online, CRM, ERP y plataformas de pago mediante APIs. Automatizamos el intercambio de datos y el seguimiento de errores.",
    },
    en: {
      title: "Integrations and APIs",
      short: "We connect the tools you use so your team only enters data once.",
      seoTitle: "System integration and API development",
      seoDescription: "Connect your online store, CRM, ERP and payment tools with custom APIs. Automate data transfers and get alerts when a sync fails.",
    },
  },
  {
    slug: "maintenance-support",
    group: "development",
    image: "/images/editorial/studio-engineering-digital.webp",
    pt: {
      title: "Manutenção e suporte",
      short: "Atualizações, correções e pequenas melhorias para sites e aplicações em funcionamento.",
      seoTitle: "Manutenção e suporte para sites e aplicações",
      seoDescription: "Acompanhamos o seu site ou aplicação com monitorização, atualizações, correção de erros e um plano de melhorias por prioridade.",
    },
    es: {
      slug: "mantenimiento-y-soporte",
      title: "Mantenimiento y soporte",
      short: "Actualizaciones, correcciones y mejoras para webs y aplicaciones en funcionamiento.",
      seoTitle: "Mantenimiento y soporte de webs y aplicaciones",
      seoDescription: "Cuidamos tu web o aplicación con supervisión, actualizaciones, corrección de errores y un plan de mejoras por orden de prioridad.",
    },
    en: {
      title: "Maintenance and support",
      short: "Updates, fixes and ongoing improvements for live websites and apps.",
      seoTitle: "Website and application maintenance and support",
      seoDescription: "Keep your website or business application running with monitoring, software updates, bug fixes and a prioritised improvement plan.",
    },
  },
  {
    slug: "consulting-ux",
    group: "development",
    image: "/images/editorial/studio-design-digital.webp",
    pt: {
      title: "Consultoria tecnológica e UX",
      short: "Identificamos onde os clientes desistem e que alterações vale a pena testar primeiro.",
      seoTitle: "Consultoria tecnológica e auditoria de UX",
      seoDescription: "Avaliamos a experiência de utilização e a base técnica do seu produto digital. Receba um plano de melhorias e um protótipo do percurso prioritário.",
    },
    es: {
      slug: "consultoria-tecnologica-y-ux",
      title: "Consultoría tecnológica y UX",
      short: "Identificamos dónde abandonan tus clientes y qué cambios conviene probar primero.",
      seoTitle: "Consultoría tecnológica y auditoría de UX",
      seoDescription: "Analizamos la experiencia de usuario y la base técnica de tu producto digital. Recibe un plan de mejoras y un prototipo del recorrido prioritario.",
    },
    en: {
      title: "Technology and UX consulting",
      short: "Find where customers drop out and decide which changes to test first.",
      seoTitle: "Technology consulting and UX audits",
      seoDescription: "We review your digital product’s usability and technical foundations. Get a prioritised plan and a prototype for a key customer journey.",
    },
  },
  {
    slug: "digital-strategy",
    group: "marketing",
    image: "/images/editorial/capability-strategy-digital.webp",
    pt: {
      slug: "estrategia-digital",
      title: "Estratégia digital",
      short: "Escolhemos os públicos, as mensagens e os canais em que faz sentido investir.",
      seoTitle: "Estratégia de marketing digital para empresas",
      seoDescription: "Definimos um plano de marketing digital para a sua empresa com objetivos comerciais, canais, orçamento e critérios para avaliar resultados.",
    },
    es: {
      slug: "estrategia-digital",
      title: "Estrategia digital",
      short: "Elegimos las audiencias, los mensajes y los canales en los que merece la pena invertir.",
      seoTitle: "Estrategia de marketing digital para empresas",
      seoDescription: "Diseñamos un plan de marketing digital para tu empresa con objetivos comerciales, canales, presupuesto y criterios para evaluar resultados.",
    },
    en: {
      title: "Digital strategy",
      short: "Decide which audiences to reach, what to say and where to invest.",
      seoTitle: "Digital marketing strategy for businesses",
      seoDescription: "We build a digital marketing plan around your business goals, with priority channels, a budget breakdown and a way to measure results.",
    },
  },
  {
    slug: "social-media",
    group: "marketing",
    image: "/images/editorial/capability-product-digital.webp",
    pt: {
      slug: "gestao-redes-sociais",
      title: "Gestão de redes sociais",
      short: "Planeamos e publicamos conteúdos que respondem às perguntas dos seus clientes.",
      seoTitle: "Gestão de redes sociais para empresas",
      seoDescription: "Gerimos redes sociais para PME e marcas, desde o calendário editorial à publicação e análise de conteúdos em Instagram, Facebook e LinkedIn.",
    },
    es: {
      slug: "gestion-redes-sociales",
      title: "Gestión de redes sociales",
      short: "Planificamos y publicamos contenidos que responden a las preguntas de tus clientes.",
      seoTitle: "Gestión de redes sociales para empresas",
      seoDescription: "Gestionamos redes sociales para pymes y marcas, desde el calendario editorial hasta la publicación y el análisis en Instagram, Facebook y LinkedIn.",
    },
    en: {
      title: "Social media management",
      short: "We plan and publish posts that answer real questions from your customers.",
      seoTitle: "Social media management for businesses",
      seoDescription: "We manage social media for businesses and brands, from editorial calendars to publishing and reporting on Instagram, Facebook and LinkedIn.",
    },
  },
  {
    slug: "content-marketing",
    group: "marketing",
    image: "/images/editorial/studio-design-digital.webp",
    pt: {
      slug: "criacao-conteudos",
      title: "Criação de conteúdos",
      short: "Textos e materiais visuais para explicar a sua oferta em cada canal.",
      seoTitle: "Criação de conteúdos e copywriting para empresas",
      seoDescription: "Criamos textos para sites, artigos, páginas de produto e conteúdos para redes sociais a partir do conhecimento da sua equipa.",
    },
    es: {
      slug: "creacion-de-contenidos",
      title: "Creación de contenidos",
      short: "Textos y recursos visuales para explicar lo que ofreces en cada canal.",
      seoTitle: "Creación de contenidos y copywriting para empresas",
      seoDescription: "Creamos textos para webs, artículos, fichas de producto y contenidos para redes sociales a partir de la experiencia de tu equipo.",
    },
    en: {
      title: "Content creation",
      short: "Writing and visual assets that explain your offer across different channels.",
      seoTitle: "Content creation and copywriting for businesses",
      seoDescription: "We turn your team’s expertise into website copy, articles, product pages and social media content that help buyers make a decision.",
    },
  },
  {
    slug: "paid-ads",
    group: "marketing",
    image: "/images/editorial/capability-commerce-digital.webp",
    pt: {
      slug: "google-ads-meta-ads",
      title: "Google Ads e Meta Ads",
      short: "Criamos anúncios e acompanhamos os contactos e as vendas que chegam de cada campanha.",
      seoTitle: "Gestão de campanhas Google Ads e Meta Ads",
      seoDescription: "Planeamos e gerimos publicidade no Google, Instagram e Facebook para captar pedidos e vendas. A verba de anúncios é paga à plataforma.",
    },
    es: {
      slug: "google-ads-meta-ads",
      title: "Google Ads y Meta Ads",
      short: "Creamos anuncios y analizamos los contactos y las ventas de cada campaña.",
      seoTitle: "Gestión de campañas de Google Ads y Meta Ads",
      seoDescription: "Gestionamos publicidad en Google, Instagram y Facebook para captar clientes y generar ventas. La inversión publicitaria se paga a la plataforma.",
    },
    en: {
      slug: "google-ads-meta-ads",
      title: "Google Ads and Meta Ads",
      short: "We create ads and track the enquiries and sales each campaign brings in.",
      seoTitle: "Google Ads and Meta Ads campaign management",
      seoDescription: "We plan and manage Google, Instagram and Facebook ads to attract enquiries and sales. You pay ad spend directly to the platforms.",
    },
  },
  {
    slug: "seo",
    group: "marketing",
    image: "/images/editorial/capability-web-digital.webp",
    pt: {
      slug: "seo-local",
      title: "SEO e SEO local",
      short: "Melhoramos a presença do seu negócio na pesquisa do Google e no Maps.",
      seoTitle: "Serviços de SEO técnico, conteúdos e SEO local",
      seoDescription: "Avaliamos o site, melhoramos páginas de serviço e otimizamos o Perfil de Empresa no Google para pesquisas relevantes na sua área.",
    },
    es: {
      slug: "posicionamiento-seo-local",
      title: "SEO y SEO local",
      short: "Mejoramos la presencia de tu negocio en la búsqueda de Google y en Maps.",
      seoTitle: "Posicionamiento SEO, SEO técnico y SEO local",
      seoDescription: "Analizamos tu web, mejoramos las páginas de servicios y optimizamos tu Perfil de Empresa en Google para búsquedas relevantes en tu zona.",
    },
    en: {
      slug: "seo-local-search",
      title: "SEO and local search",
      short: "Help people find your services in Google Search and Maps.",
      seoTitle: "Technical SEO, content and local SEO services",
      seoDescription: "We review your site, improve service pages and optimise your Google Business Profile for the searches that matter in your area.",
    },
  },
  {
    slug: "email-marketing",
    group: "marketing",
    image: "/images/editorial/capability-strategy-digital.webp",
    pt: {
      slug: "email-marketing-automacao",
      title: "Email marketing e automação",
      short: "Newsletters e sequências de emails que acompanham cada etapa da relação com o cliente.",
      seoTitle: "Email marketing e automação de campanhas",
      seoDescription: "Criamos newsletters e sequências automáticas de boas-vindas, acompanhamento e pós-venda, com segmentação e análise de resultados.",
    },
    es: {
      slug: "email-marketing-automatizacion",
      title: "Email marketing y automatización",
      short: "Boletines y secuencias de correos para cada etapa de la relación con tus clientes.",
      seoTitle: "Email marketing y automatización de campañas",
      seoDescription: "Creamos newsletters y secuencias automáticas de bienvenida, seguimiento y posventa, con segmentación y análisis de resultados.",
    },
    en: {
      slug: "email-marketing-automation",
      title: "Email marketing and automation",
      short: "Newsletters and automated emails for each stage of the customer relationship.",
      seoTitle: "Email marketing and campaign automation",
      seoDescription: "We create newsletters, welcome sequences, follow-up emails and post-purchase campaigns with audience segmentation and reporting.",
    },
  },
  {
    slug: "analytics",
    group: "marketing",
    image: "/images/editorial/cta-laptop-digital.webp",
    pt: {
      slug: "analise-otimizacao-campanhas",
      title: "Análise de campanhas",
      short: "Ligamos os dados das campanhas às propostas e vendas para decidir onde investir.",
      seoTitle: "Análise e otimização de campanhas de marketing",
      seoDescription: "Comparamos custos por contacto qualificado, propostas e vendas entre canais. Identificamos perdas e planeamos testes para melhorar a conversão.",
    },
    es: {
      slug: "analisis-optimizacion-campanas",
      title: "Análisis de campañas",
      short: "Relacionamos los datos de las campañas con las propuestas y ventas para decidir dónde invertir.",
      seoTitle: "Análisis y optimización de campañas de marketing",
      seoDescription: "Comparamos costes por contacto cualificado, propuestas y ventas por canal. Detectamos puntos de abandono y proponemos pruebas de conversión.",
    },
    en: {
      slug: "campaign-analytics",
      title: "Campaign analytics",
      short: "Connect campaign data to quotes and sales so you know where to invest next.",
      seoTitle: "Marketing campaign analysis and optimisation",
      seoDescription: "Compare costs per qualified enquiry, quote and sale across channels. Find where prospects drop out and plan tests to improve conversion.",
    },
  },
] as const satisfies readonly CatalogueEntry[];

export type ServiceSlug = (typeof catalogue)[number]["slug"];
export type ServiceContent = CatalogueEntry & { slug: ServiceSlug };
export const services: readonly ServiceContent[] = catalogue;

// Keep the complementary options mentioned on the homepage close to the primary offer.
const related: Record<ServiceSlug, ServiceSlug> = {
  "sites-landing-pages": "ecommerce",
  ecommerce: "sites-landing-pages",
  "web-applications": "mobile-apps",
  "mobile-apps": "web-applications",
  "integrations-apis": "maintenance-support",
  "maintenance-support": "integrations-apis",
  "consulting-ux": "web-applications",
  "digital-strategy": "seo",
  seo: "digital-strategy",
  "social-media": "content-marketing",
  "content-marketing": "social-media",
  "paid-ads": "analytics",
  analytics: "paid-ads",
  "email-marketing": "content-marketing",
};

export function relatedService(slug: ServiceSlug) {
  return getService(related[slug])!;
}

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function serviceSlug(service: ServiceContent, locale: Locale) {
  return service[locale].slug ?? service.slug;
}

export function findServiceBySlug(slug: string, locale: Locale) {
  return services.find((service) => serviceSlug(service, locale) === slug);
}
