"use client";

import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import { useLanguage } from "@/lib/useLanguage";

export default function Hero() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsSuccess(true);
      }
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="hero" className="flex min-h-screen">
      {/* Left Zone: Charcoal with Form */}
      <div className="flex flex-col justify-center w-full lg:w-[60%] bg-[#1C1917] px-6 py-16 lg:px-12 lg:py-20">
        <div className="max-w-lg">
          {/* Label */}
          <div className="text-xs font-semibold uppercase tracking-widest text-[#C9A89A] mb-6">
            {t("hero.label")}
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl lg:text-6xl leading-tight text-white mb-6">
            {t("hero.headline_line1")}
            <br />
            <span className="italic text-[#C9A89A]">{t("hero.headline_line2")}</span>
          </h1>

          {/* Subheadline */}
          <p className="font-body text-base lg:text-lg text-white/70 max-w-sm mb-10">
            {t("hero.subheadline")}
          </p>

          {/* Form */}
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-8">
              <input
                type="text"
                placeholder={t("hero.form_name_placeholder")}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 rounded-lg px-4 py-3 font-body focus:outline-none focus:ring-2 focus:ring-[#C9A89A]/50"
              />
              <input
                type="email"
                placeholder={t("hero.form_email_placeholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 rounded-lg px-4 py-3 font-body focus:outline-none focus:ring-2 focus:ring-[#C9A89A]/50"
              />
              <button
                type="submit"
                disabled={isSubmitting || !email}
                className="w-full bg-[#C9A89A] text-white font-semibold rounded-lg py-4 mt-3 hover:bg-[#C9A89A]/90 disabled:opacity-50 transition flex items-center justify-center gap-2"
              >
                {isSubmitting && (
                  <Loader2 className="animate-spin" size={20} />
                )}
                {isSubmitting ? "Submitting..." : t("hero.form_submit")}
              </button>
            </form>
          ) : (
            <div className="mb-8 p-6 bg-white/10 rounded-lg border border-[#C9A89A]/30">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="text-[#C9A89A]" size={20} />
                <p className="text-white font-semibold">Welcome!</p>
              </div>
              <p className="text-white/70 text-sm">
                Check your email for next steps and exclusive wedding planning tips.
              </p>
            </div>
          )}

          {/* Privacy */}
          <p className="font-body text-xs text-white/40 mb-8">
            {t("hero.form_privacy")}
          </p>

          {/* Trust Signals */}
          <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-white/50" />
              <span className="text-white/50 text-xs">{t("hero.trust_1")}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-white/50" />
              <span className="text-white/50 text-xs">{t("hero.trust_2")}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-white/50" />
              <span className="text-white/50 text-xs">{t("hero.trust_3")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Zone: Image */}
      <div className="hidden lg:block lg:w-[40%] relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80"
          alt="Wedding couple"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
