"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

export type CapabilityItem = {
  image: string;
  alt: string;
  title: string;
  label: string;
};

function positions(rail: HTMLDivElement) {
  const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-capability-card]"));
  const origin = cards[0]?.offsetLeft ?? 0;
  const maximum = Math.max(0, rail.scrollWidth - rail.clientWidth);
  return cards.map((card) => Math.min(maximum, card.offsetLeft - origin));
}

export function CapabilityRail({
  items,
  previousLabel,
  nextLabel,
  regionLabel,
}: {
  items: CapabilityItem[];
  previousLabel: string;
  nextLabel: string;
  regionLabel: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [limits, setLimits] = useState({ previous: false, next: false });


  function move(direction: -1 | 1) {
    const rail = railRef.current;
    if (!rail) return;
    const targets = positions(rail);
    const target = direction === 1
      ? targets.find((left) => left > rail.scrollLeft + 1)
      : targets.findLast((left) => left < rail.scrollLeft - 1);
    if (target === undefined) return;
    rail.scrollTo({ left: target, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  const updateActive = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const closest = positions(rail).reduce(
      (best, left, index) => {
        const distance = Math.abs(left - rail.scrollLeft);
        return distance < best.distance ? { index, distance } : best;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    );
    setActive(closest.index);
    const previous = rail.scrollLeft > 1;
    const next = rail.scrollLeft < rail.scrollWidth - rail.clientWidth - 1;
    setLimits((current) => current.previous === previous && current.next === next ? current : { previous, next });
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(updateActive);
    observer.observe(rail);
    Array.from(rail.children).forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [updateActive]);

  return (
    <div className="capability-rail-shell" role="region" aria-label={regionLabel}>
      <div ref={railRef} className="capability-rail" onScroll={updateActive}>
        {items.map((item, index) => (
          <figure key={item.image} className="capability-card" data-capability-card data-reveal="media" data-reveal-index={index}>
            <div className="capability-image">
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 82vw, (max-width: 1024px) 42vw, 24vw" className="object-cover" />
            </div>
            <figcaption>
              <span>{item.title}</span>
              <small>{item.label}</small>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="capability-controls">
        <div className="capability-dots" aria-hidden="true">
          {items.map((item, index) => <span key={item.image} data-active={index === active} />)}
        </div>
        <div className="capability-buttons">
          <button type="button" onClick={() => move(-1)} disabled={!limits.previous} aria-label={previousLabel}><Icon name="arrow-left" size={17} /></button>
          <button type="button" onClick={() => move(1)} disabled={!limits.next} aria-label={nextLabel}><Icon name="arrow" size={17} /></button>
        </div>
      </div>
    </div>
  );
}
