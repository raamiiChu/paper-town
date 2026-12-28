import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { type Locale, routing } from "./routing";

/**
 * Validates the `[locale]` route segment and registers it for this request.
 * Call it in every page and layout under `src/app/[locale]/`: Next.js renders
 * them independently, and without it next-intl reads the locale from request
 * headers, which turns the route dynamic.
 */
export const setupRouteLocale = (locale: string): Locale => {
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  return locale;
};
