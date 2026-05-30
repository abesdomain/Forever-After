"use client";

import { useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { useLanguage } from "@/lib/useLanguage";

/**
 * Wire a real provider by replacing the handleSubmit POST logic.
 *
 * Example integrations:
 * - Loops.so: POST https://api.loops.so/api/v1/contacts/create
 *   Headers: { "Authorization": `Bearer ${LOOPS_API_KEY}` }
 *   Body: { email, firstName: name }
 *
 * - ConvertKit: POST https://api.convertkit.com/v3/subscribers
 *   Body: { email_address: email, first_name: name, api_key: CONVERTKIT_KEY }
 *
 * - Cloudflare Worker: POST /api/waitlist to your own endpoint
 *   Worker handles provider logic server-side
 */

export default function WaitlistForm() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
        // Mock success for demo if endpoint not live
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsSuccess(true);
      }
    } catch {
      // Mock success for demo if endpoint not live
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div
        id="waitlist"
        className="w-full bg-white py-24"
      >
        <div className="max-w-xl mx-auto flex flex-col items-center text-center">
          <Heart className="text-blush mb-6" size={48} />
          <p className="font-body text-lg text-charcoal">
            {t("waitlist.success_message")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      id="waitlist"
      className="w-full bg-white py-24"
    >
      <div className="max-w-xl mx-auto">
        <h1 className="font-display italic text-5xl text-charcoal text-center">
          {t("waitlist.heading")}
        </h1>
        <p className="font-body text-lg text-charcoal/70 text-center mt-3 mb-10">
          {t("waitlist.subheading")}
        </p>

        <div role="form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-blush/40 rounded-lg px-4 py-3 font-body focus:outline-none focus:ring-2 focus:ring-blush/50"
          />
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-blush/40 rounded-lg px-4 py-3 font-body focus:outline-none focus:ring-2 focus:ring-blush/50"
          />
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-blush text-white rounded-full py-4 font-body font-semibold hover:opacity-90 disabled:opacity-50 transition flex items-center justify-center gap-2"
          >
            {isSubmitting && (
              <Loader2 className="animate-spin" size={20} />
            )}
            {isSubmitting ? "Submitting..." : "Join the waitlist"}
          </button>
        </div>

        <p className="font-body text-xs text-charcoal/40 text-center mt-4">
          {t("waitlist.privacy_copy")}
        </p>
      </div>
    </div>
  );
}
