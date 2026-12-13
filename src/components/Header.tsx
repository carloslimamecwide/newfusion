"use client";

import { useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Wordmark } from "./Wordmark";
import { Languages, type LanguageProps } from "./Languages";
import { Icon } from "./Icon";
import { siteName } from "@/lib/site";

export function Header({ slugs }: LanguageProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menu.current?.open) {
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus({ preventScroll: true });
    }
  }

  useEffect(() => {
    const screen = window.matchMedia("(min-width: 64rem)");
    const outside = (event: Event) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    screen.addEventListener("change", closeMenu);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      screen.removeEventListener("change", closeMenu);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  const links = (
    <>
      <Link aria-current={pathname.startsWith("/servicos") ? "page" : undefined} href="/servicos">{t("services")}</Link>
      <Link aria-current={pathname === "/precos" ? "page" : undefined} href="/precos">{t("pricing")}</Link>
      <Link aria-current={pathname === "/sobre" ? "page" : undefined} href="/sobre">{t("studio")}</Link>
      <Link href={{ pathname: "/", hash: "processo" }}>{t("process")}</Link>
    </>
  );
  const actions = (
    <>
      <Languages slugs={slugs} />
      <Link href="/contacto" className="button-primary">{t("cta")}<span className="button-icon"><Icon name="arrow" /></span></Link>
    </>
  );

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" aria-label={t("homeLabel", { brand: siteName })} className="site-logo"><Wordmark /></Link>
        <nav className="desktop-nav" aria-label={t("mainNavigation")}>{links}</nav>
        <div className="desktop-actions">{actions}</div>
        <details ref={menu} className="mobile-menu" onKeyDown={(e) => { if (e.key === "Escape") closeMenu(); }}>
          <summary>
            <span className="when-closed"><Icon name="menu" /><span className="sr-only">{t("openMenu")}</span></span>
            <span className="when-open"><Icon name="close" /><span className="sr-only">{t("closeMenu")}</span></span>
          </summary>
          <div className="menu-panel" onClick={(event) => {
            if ((event.target as Element).closest("a")) closeMenu();
          }}>
            <nav aria-label={t("mobileNavigation")}>{links}</nav>
            <div className="menu-actions">{actions}</div>
          </div>
        </details>
      </div>
    </header>
  );
}
