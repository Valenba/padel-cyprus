"use client";

import { useTranslations } from "next-intl";

const icons = ["🎯", "👥", "🏕️", "🏢"];
const accents = [
  "border-green-800 hover:border-green-600",
  "border-blue-900 hover:border-blue-700",
  "border-orange-900 hover:border-orange-700",
  "border-purple-900 hover:border-purple-700",
];
const iconBg = [
  "bg-green-950 text-green-400",
  "bg-blue-950 text-blue-400",
  "bg-orange-950 text-orange-400",
  "bg-purple-950 text-purple-400",
];

export default function Services() {
  const t = useTranslations("services");

  const items = [0, 1, 2, 3].map((i) => ({
    icon: icons[i],
    accent: accents[i],
    iconBg: iconBg[i],
    title: t(`items.${i}.title`),
    description: t(`items.${i}.description`),
  }));

  return (
    <section id="services" className="py-24 bg-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className={`bg-zinc-950 rounded-2xl p-8 border ${item.accent} transition-colors`}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl text-2xl mb-6 ${item.iconBg}`}>
                {item.icon}
              </div>
              <h3 className="font-bold text-white text-xl mb-3">{item.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
