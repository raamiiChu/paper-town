import { useTranslations } from "next-intl";
import { use } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { setupRouteLocale } from "@/i18n/setup-route-locale";

type Props = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export default function Home({ params }: Props) {
  const current = setupRouteLocale(use(params).locale);
  const t = useTranslations("Home");
  const other = routing.locales.find((l) => l !== current);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-semibold">{t("title")}</h1>
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href="/" locale={other} />}
      >
        {t("switchLocale")}
      </Button>
    </main>
  );
}
