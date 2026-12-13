import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt", "es", "en"],
  defaultLocale: "pt",
  localePrefix: "always",
  localeDetection: false,
  localeCookie: false,
  // Service slugs are localised too. The page metadata supplies the precise alternates.
  alternateLinks: false,
  pathnames: {
    "/": "/",
    "/servicos": { pt: "/servicos", es: "/servicios", en: "/services" },
    "/servicos/[slug]": { pt: "/servicos/[slug]", es: "/servicios/[slug]", en: "/services/[slug]" },
    "/precos": { pt: "/precos", es: "/paquetes", en: "/pricing" },
    "/portfolio": "/portfolio",
    "/portfolio/[slug]": "/portfolio/[slug]",
    "/sobre": { pt: "/sobre", es: "/equipo", en: "/about" },
    "/contacto": { pt: "/contacto", es: "/contacto", en: "/contact" },
    "/privacidade": { pt: "/privacidade", es: "/privacidad", en: "/privacy" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type Pathnames = keyof typeof routing.pathnames;
export type StaticPath = Exclude<Pathnames, `${string}/[slug]`>;
