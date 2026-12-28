import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en-GB", "zh-TW"],
  defaultLocale: "en-GB",
  localePrefix: {
    mode: "always",
    prefixes: { "en-GB": "/en", "zh-TW": "/zh" },
  },
});

export type Locale = (typeof routing.locales)[number];
