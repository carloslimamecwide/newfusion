import type { Locale } from "@/i18n/routing";

export type LocalizedImage = { src: string } & Record<Locale, { alt: string }>;
export type CaseMetric = { value: string } & Record<Locale, { label: string }>;
export type CaseStudy = {
  slug: string;
  published: boolean;
  cover: LocalizedImage;
  gallery: LocalizedImage[];
  tags: string[];
  metrics: CaseMetric[];
} & Record<Locale, {
  title: string;
  clientLabel: string;
  summary: string;
  context: string;
  challenge: string;
  solution: string;
  result: string;
  stack: string[];
}>;

// Only publish authorised projects with verifiable details. Demos stay separate.
export const cases: CaseStudy[] = [];
export const publishedCases = cases.filter((item) => item.published);

export function getPublishedCase(slug: string) {
  return publishedCases.find((item) => item.slug === slug);
}

export function getCaseImageAlt(image: LocalizedImage, locale: Locale) {
  return image[locale].alt;
}
