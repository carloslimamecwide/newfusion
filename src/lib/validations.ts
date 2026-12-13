import { z } from "zod";
import { services } from "@/content/services";
import { routing } from "@/i18n/routing";

export const projectTypeSchema = z.enum([
  "development", "marketing", "combined", "other",
  ...services.map((service) => service.slug),
  // Keep accepting requests from the previous form during deployment.
  "website", "web-app",
] as const);

export const budgetSchema = z.enum(["1500-2999", "3000-5999", "6000-14999", "15000-plus", "unsure"]);
export const timelineSchema = z.enum(["asap", "1-3-months", "3-6-months", "flexible"]);

// Discard unrecognised attribution rather than rejecting an otherwise valid request.
const campaignTag = z.string().trim().min(1).max(120).regex(/^[^\r\n<>@]+$/).optional().catch(undefined);
export const attributionSchema = z.object({
  from: z.string().max(250).regex(/^\/(pt|es|en)(\/[a-z0-9_-]+)*\/?$/).optional().catch(undefined),
  utm_source: campaignTag,
  utm_medium: campaignTag,
  utm_campaign: campaignTag,
});

export const contactSchema = attributionSchema.extend({
  name: z.string().trim().min(2).max(100).regex(/^[^\r\n]+$/),
  email: z.string().trim().max(200).pipe(z.email()),
  projectType: projectTypeSchema,
  message: z.string().trim().min(3).max(5000),
  company: z.string().trim().max(120).regex(/^[^\r\n]*$/).optional(),
  budget: budgetSchema.optional().or(z.literal("")),
  timeline: timelineSchema.optional().or(z.literal("")),
  website: z.string().max(200).optional(),
  locale: z.enum(routing.locales).default(routing.defaultLocale),
});

export type Attribution = z.infer<typeof attributionSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
