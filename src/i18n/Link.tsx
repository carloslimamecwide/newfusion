"use client";

import { type ComponentProps, type ReactNode, Suspense, createContext, useContext, useLayoutEffect, useState } from "react";
import { useParams, useSearchParams, type ReadonlyURLSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { BaseLink, getPathname, usePathname as useRoute } from "./base";
import { routing, type Locale } from "./routing";

const LinkParams = createContext<ReadonlyURLSearchParams | null>(null);

// App Router navigation can change the query without firing a popstate event.
function QueryObserver({ onChange }: { onChange: (params: ReadonlyURLSearchParams) => void }) {
  const params = useSearchParams();
  useLayoutEffect(() => onChange(params), [onChange, params]);
  return null;
}

export function LinkParamsProvider({ children }: { children: ReactNode }) {
  const [params, setParams] = useState<ReadonlyURLSearchParams | null>(null);
  return (
    <LinkParams.Provider value={params}>
      {/* Only the observer needs the browser query. Keep every link in the static HTML. */}
      <Suspense fallback={null}><QueryObserver onChange={setParams} /></Suspense>
      {children}
    </LinkParams.Provider>
  );
}

// During static rendering Next can supply the internal path of a translated rewrite.
// Normalize it before building language links and the public source of a request.
export function usePathname() {
  const route = useRoute();
  if (route.startsWith("/servicos/")) return "/servicos/[slug]";
  return Object.hasOwn(routing.pathnames, route) ? route : "/";
}

// Only carry campaign codes between pages. No tracking cookies, full referrers or form data.
export function Link({ href, ...props }: ComponentProps<typeof BaseLink>) {
  const path = usePathname();
  const locale = useLocale() as Locale;
  const { slug } = useParams<{ slug?: string }>();
  const params = useContext(LinkParams);
  const query: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = params?.get(key);
    if (value && value.length <= 120 && !/[\r\n<>@]/.test(value)) query[key] = value;
  }

  const target = typeof href === "string" ? { pathname: href } : href;
  if (target.pathname === "/contacto") {
    if (path !== "/contacto") {
      const current = path === "/servicos/[slug]" || path === "/portfolio/[slug]"
        ? { pathname: path, params: { slug: slug ?? "" } }
        : path;
      query.from = getPathname({ locale, href: current });
    } else if (props.locale) {
      for (const key of ["service", "from"]) {
        const value = params?.get(key);
        if (value) query[key] = value;
      }
    }
  }

  const dest = Object.keys(query).length
    ? { ...target, query: { ...query, ...(typeof href === "object" && typeof href.query === "object" ? href.query : {}) } }
    : href;
  return <BaseLink {...props} href={dest} />;
}
