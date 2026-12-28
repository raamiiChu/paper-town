import { useLocale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Link } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";

type Props = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export default function Home({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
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
