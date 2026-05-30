"use client";

import { useLanguage } from "@/lib/useLanguage";

export default function Footer() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <footer className="bg-white border-t border-blush/20 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          {/* Left: Branding */}
          <div>
            <h3 className="font-display italic text-xl font-semibold">
              Forever After
            </h3>
            <p className="font-body text-sm text-charcoal/50 mt-1">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Center: Language Toggle */}
          <div className="flex justify-center md:justify-start">
            <div className="flex bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setLocale("en")}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition ${
                  locale === "en"
                    ? "bg-blush text-white"
                    : "text-charcoal hover:bg-gray-200"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLocale("es")}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition ${
                  locale === "es"
                    ? "bg-blush text-white"
                    : "text-charcoal hover:bg-gray-200"
                }`}
              >
                ES
              </button>
            </div>
          </div>

          {/* Right: Copyright */}
          <div className="flex md:justify-end">
            <p className="font-body text-xs text-charcoal/40">
              {t("footer.copyright")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
