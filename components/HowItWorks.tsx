"use client";

import { useLanguage } from "@/lib/useLanguage";

export default function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    {
      number: t("how_it_works.step_1.number"),
      title: t("how_it_works.step_1.title"),
      body: t("how_it_works.step_1.body"),
    },
    {
      number: t("how_it_works.step_2.number"),
      title: t("how_it_works.step_2.title"),
      body: t("how_it_works.step_2.body"),
    },
    {
      number: t("how_it_works.step_3.number"),
      title: t("how_it_works.step_3.title"),
      body: t("how_it_works.step_3.body"),
    },
  ];

  return (
    <section id="how-it-works" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Centered Heading */}
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl mb-4">
            {t("how_it_works.section_title")}
          </h2>
          <div className="h-0.5 w-10 bg-rose-500 mx-auto mt-4" />
        </div>

        {/* Desktop Connector Line */}
        <div className="hidden md:block absolute left-0 right-0 top-1/3 h-px bg-blush/20" style={{ marginTop: "3rem" }} />

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, i) => (
            <div key={i} className="p-8 relative overflow-hidden">
              {/* Decorative Number */}
              <div className="font-display text-9xl text-blush/30 absolute top-0 left-0 z-0 leading-none">
                {step.number}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="font-display text-3xl pt-16 mb-2">
                  {step.title}
                </h3>
                <p className="font-body text-base text-charcoal/70">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
