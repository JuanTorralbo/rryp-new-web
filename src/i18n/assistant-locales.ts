import { LOCALES } from "./config";

export const ASSISTANT_LOCALES = [...LOCALES, "fr", "ar"] as const;
export type AssistantLocale = (typeof ASSISTANT_LOCALES)[number];
