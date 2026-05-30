"use client";

import { useLanguage } from "@/lib/useLanguage";

export default function Navbar() {
  const { locale, setLocale, t } = useLanguage();

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-40 bg-white/95 backdrop-blur border-b border-rose-200/30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left: Logo */}
        <button
          onClick={() => handleScroll("hero")}
          className="font-display italic text-xl font-semibold cursor-pointer hover:opacity-80"
        >
          Forever After
        </button>

        {/* Center: Desktop navigation links */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => handleScroll("features")}
            className="font-body text-sm text-charcoal hover:text-blush transition"
          >
            {t("nav.link_features")}
          </button>
          <button
            onClick={() => handleScroll("how-it-works")}
            className="font-body text-sm text-charcoal hover:text-blush transition"
          >
            {t("nav.link_how_it_works")}
          </button>
        </div>

        {/* Right: Language toggle + CTA */}
        <div className="flex items-center gap-4">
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
          <button
            onClick={() => handleScroll("waitlist")}
            className="hidden md:block bg-blush text-white px-6 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition"
          >
            {t("nav.join_waitlist")}
          </button>
        </div>
      </div>
    </nav>
  );
}
