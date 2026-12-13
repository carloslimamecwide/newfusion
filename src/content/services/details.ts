import type { ServiceSlug } from "../services";
import { pt } from "./pt";
import { es } from "./es";
import { en } from "./en";

export type Details = Record<ServiceSlug, {
  pitch: string;
  includes: string[];
  process: string[];
  question: string;
  answer: string;
}>;

export const details = { pt, es, en };

export const labels = {
  pt: {
    title: "Serviços",
    seoTitle: "Serviços de desenvolvimento e marketing digital",
    description: "Sites, lojas online, aplicações e campanhas digitais para empresas. Fale diretamente com o Carlos ou a Catarina e peça uma proposta à medida.",
    intro: "Escolha um serviço ou combine desenvolvimento e marketing num só projeto.",
    development: "Desenvolvimento",
    marketing: "Marketing digital",
    all: "Todos os serviços",
    action: "Pedir proposta",
    unsure: "por onde começar?",
    includes: "o que inclui",
    process: "como trabalhamos",
    faq: "perguntas frequentes",
    pricing: "Como é calculado o valor?",
    quote: "A proposta descreve as entregas, o prazo e os custos de cada fase. Identificamos à parte os serviços externos e os custos recorrentes.",
    packs: "Ver pacotes",
  },
  es: {
    title: "Servicios",
    seoTitle: "Servicios de desarrollo y marketing digital",
    description: "Páginas web, tiendas online, aplicaciones y campañas digitales para empresas. Habla con Carlos o Catarina y pide un presupuesto a medida.",
    intro: "Elige un servicio o combina desarrollo y marketing en un mismo proyecto.",
    development: "Desarrollo",
    marketing: "Marketing digital",
    all: "Todos los servicios",
    action: "Pedir presupuesto",
    unsure: "¿por dónde empezar?",
    includes: "qué incluye",
    process: "cómo trabajamos",
    faq: "preguntas frecuentes",
    pricing: "¿Cómo se calcula el precio?",
    quote: "La propuesta detalla las entregas, los plazos y el coste de cada fase. Indicamos por separado los servicios externos y los costes recurrentes.",
    packs: "Ver paquetes",
  },
  en: {
    title: "Services",
    seoTitle: "Development and digital marketing services",
    description: "Websites, online stores, apps and digital campaigns for businesses. Work directly with Carlos or Catarina and get a quote tailored to your project.",
    intro: "Choose one service or bring development and marketing together in a single project.",
    development: "Development",
    marketing: "Digital marketing",
    all: "All services",
    action: "Request a quote",
    unsure: "where to start?",
    includes: "what’s included",
    process: "how we work",
    faq: "frequently asked questions",
    pricing: "How do you calculate the price?",
    quote: "Your quote sets out deliverables, timings and costs for each phase. We list third-party services and recurring fees separately.",
    packs: "View packages",
  },
};
