"use client";

import { useTranslation } from "react-i18next";
import type { MembershipPlan } from "@/types";

export function usePlanDisplayName() {
  const { t } = useTranslation("memberships");

  return (plan: MembershipPlan | undefined) => {
    if (!plan) return "—";
    if (plan.isDefault && plan.nameKey) {
      const key = plan.nameKey as "monthly" | "quarterly" | "semiAnnual" | "annual";
      const translated = t(key, { defaultValue: "" });
      if (translated) return translated;
    }
    return plan.name;
  };
}
