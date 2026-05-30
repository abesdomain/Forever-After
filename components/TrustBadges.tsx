"use client";

import { Star, Shield, Lock, Globe } from "lucide-react";
import { useLanguage } from "@/lib/useLanguage";

const BADGE_ICONS = [
  { Icon: Star, key: "trust.reliability" },
  { Icon: Shield, key: "trust.security" },
  { Icon: Lock, key: "trust.privacy" },
  { Icon: Globe, key: "trust.global" },
];

export default function TrustBadges() {
  const { t } = useLanguage();

  return (
    <div className="w-full bg-sage-10 py-6">
      <div className="flex flex-row justify-center gap-8 flex-wrap">
        {BADGE_ICONS.map(({ Icon, key }) => (
          <div key={key} className="flex items-center gap-2">
            <Icon size={16} className="text-blush" />
            <span className="font-body text-sm text-charcoal">{t(key)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
