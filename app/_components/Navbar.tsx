"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { Link } from "@/i18n/navigation";

export default function Navbar({ locale }: { locale: string }) {
  const t = useTranslations("nav");
  const pathname = usePathname();

  const otherLocale = locale === "en" ? "es" : "en";
  const otherLocalePath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-sm border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" locale={locale} className="flex items-center gap-2">
            <span className="text-2xl">🎾</span>
            <span className="font-bold text-white text-lg">PádelCyprus</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#why" className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">
              {t("why")}
            </a>
            <a href="#services" className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">
              {t("services")}
            </a>
            <a
              href="#contact"
              className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-500 transition-colors"
            >
              {t("contact")}
            </a>
          </div>

          <a
            href={otherLocalePath}
            className="flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors border border-zinc-700 hover:border-zinc-500 rounded-md px-3 py-1.5"
          >
            <span>{locale === "en" ? "🇪🇸 ES" : "🇬🇧 EN"}</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
