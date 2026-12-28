import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { setupRouteLocale } from "@/i18n/setup-route-locale";
import "../globals.css";

type Props = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export const generateStaticParams = () =>
  routing.locales.map((locale) => ({ locale }));

export const generateMetadata = async ({
  params,
}: Omit<Props, "children">): Promise<Metadata> => {
  const locale = setupRouteLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, getPathname({ locale: l, href: "/" })]),
      ),
    },
  };
};

export default async function LocaleLayout({ children, params }: Props) {
  const locale = setupRouteLocale((await params).locale);

  return (
    <html lang={locale} className="dark">
      <body className="antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
