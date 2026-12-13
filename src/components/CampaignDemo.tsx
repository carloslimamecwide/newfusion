"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Icon } from "./Icon";

export function CampaignDemo({ label }: { label: string }) {
  const t = useTranslations("demo");
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [slot, setSlot] = useState(0);

  function go(next: number) {
    setStep(next);
    if (!next) setSlot(0);
    requestAnimationFrame(() => {
      if (dialog.current?.open) heading.current?.focus();
    });
  }

  return (
    <>
      <button type="button" className="button-primary demo-trigger"
        aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        {label}<span className="button-icon"><Icon name="arrow" /></span>
      </button>
      <noscript>
        <style>{".demo-trigger {display:none}"}</style>
        <details><summary>{label}</summary><p>{t("notice")}</p>
          {[0, 1, 2].map(n => <p key={n}>{t("labels." + n)} — {t("copy." + n)}</p>)}
        </details>
      </noscript>
      <dialog className="campaign" ref={dialog} aria-labelledby="demo-heading" onClose={() => go(0)}>
        <button className="demo-close" onClick={() => dialog.current?.close()} aria-label={t("close")}>
          <Icon name="close" />
        </button>
        <div className="campaign-layout">
          <Image src="/images/editorial/villa.webp" width={1536} height={1024} sizes="(max-width: 767px) 100vw, 40vw" alt={t("alt")} />
          <div className="campaign-copy">
            <small>{t("notice")}</small>
            <div className="campaign-progress">
              {step < 3 ? "0" + (step + 1) + " / 03 · " + t("labels." + step) : <Icon name="check" />}
            </div>
            <h3 id="demo-heading" tabIndex={-1} ref={heading}>{step < 3 ? t("titles." + step) : t("result")}</h3>
            <p>{step < 3 ? t("copy." + step) : t("finish")}</p>
            {step === 2 && <div className="time-slots" role="radiogroup" aria-labelledby="demo-heading">
              {[0, 1].map(n => (
                <label key={n}><input type="radio" name="slot" checked={slot === n} onChange={() => setSlot(n)} />
                  {t("options." + n)}
                </label>
              ))}
            </div>}
            {step === 3 && <strong>{t("labels.2")} · {t("options." + slot)}</strong>}
            <div className="campaign-actions">
              {step < 3
                ? <button className="button-primary" onClick={() => go(step + 1)}>{t("links." + step)}<span className="button-icon"><Icon name="arrow" /></span></button>
                : <Link className="button-primary" href={{ pathname: "/contacto", query: { service: "combined" } }} onClick={() => dialog.current?.close()}>{t("cta")}<span className="button-icon"><Icon name="arrow" /></span></Link>}
              {step > 0 && <button className="editorial-link" onClick={() => go(step === 3 ? 0 : step - 1)}>{t(step === 3 ? "again" : "back")}</button>}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
