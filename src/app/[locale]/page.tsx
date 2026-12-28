import { useLocale, useTranslations } from "next-intl";
import { use } from "react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { setupRouteLocale } from "@/i18n/setup-route-locale";

type Props = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export default function Home({ params }: Props) {
  setupRouteLocale(use(params).locale);
  const t = useTranslations("Home");
  const current = useLocale();
  const other = routing.locales.find((l) => l !== current);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-semibold">{t("title")}</h1>
      <Link href="/" locale={other} className="underline">
        {t("switchLocale")}
      </Link>
    </main>
  );
}
