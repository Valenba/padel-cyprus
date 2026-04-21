"use client";

import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="bg-black border-t border-zinc-900 text-zinc-500 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-xl">🎾</span>
          <span className="font-semibold text-zinc-300">PádelCyprus</span>
        </div>
        <p className="text-sm">{t("tagline")}</p>
        <p className="text-xs mt-4">© {new Date().getFullYear()} PádelCyprus. {t("rights")}</p>
      </div>
    </footer>
  );
}
