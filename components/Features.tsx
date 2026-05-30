"use client";

import { Mail, CheckCircle2, Printer } from "lucide-react";
import { useLanguage } from "@/lib/useLanguage";

const ICONS = [Mail, CheckCircle2, Printer];

export default function Features() {
  const { t } = useLanguage();

  const features = [
    {
      icon: ICONS[0],
      title: t("features.item_1.title"),
      body: t("features.item_1.body"),
    },
    {
      icon: ICONS[1],
      title: t("features.item_2.title"),
      body: t("features.item_2.body"),
    },
    {
      icon: ICONS[2],
      title: t("features.item_3.title"),
      body: t("features.item_3.body"),
    },
  ];

  return (
    <section id="features" className="bg-cream py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Centered Heading */}
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl mb-4">
            {t("features.section_title")}
          </h2>
          <div className="h-0.5 w-10 bg-rose-500 mx-auto mt-4" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition"
                style={{
                  animation: "fadeUp 0.6s ease-out",
                  animationDelay: `${i * 150}ms`,
                  animationFillMode: "both",
                }}
              >
                <Icon className="w-7 h-7 text-blush" />
                <h3 className="font-display text-2xl mt-4 mb-2">
                  {feature.title}
                </h3>
                <p className="font-body text-base text-charcoal/70 leading-relaxed">
                  {feature.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
