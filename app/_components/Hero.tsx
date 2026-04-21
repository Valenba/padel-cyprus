"use client";

import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Padel court background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1743456110628-6508997cf730?w=1920&q=80')",
        }}
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-zinc-950" />

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <span className="inline-block bg-green-600/20 border border-green-500/40 text-green-400 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
          {t("badge")}
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
          {t("title")}
        </h1>
        <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl mx-auto mb-10">
          {t("subtitle")}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-green-600 hover:bg-green-500 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-green-900/30"
          >
            {t("cta")}
          </a>
          <a
            href="#services"
            className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors border border-white/20 backdrop-blur-sm"
          >
            {t("cta_secondary")}
          </a>
        </div>
      </div>
    </section>
  );
}
