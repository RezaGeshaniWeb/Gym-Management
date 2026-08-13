import { storageService } from "@/services/storage";
import type { GymData } from "@/types";
import { createDefaultPlans } from "@/utils/defaults";

export const defaultGymData = (): GymData => ({
  members: [],
  plans: createDefaultPlans(),
  attendance: [],
  payments: [],
  settings: {
    theme: "light",
    language: "en",
  },
});

export function loadGymData(): GymData {
  const stored = storageService.load();
  if (!stored) return defaultGymData();

  return {
    members: stored.members ?? [],
    plans:
      stored.plans && stored.plans.length > 0
        ? stored.plans
        : createDefaultPlans(),
    attendance: stored.attendance ?? [],
    payments: stored.payments ?? [],
    settings: {
      theme: stored.settings?.theme === "dark" ? "dark" : "light",
      language: stored.settings?.language === "fa" ? "fa" : "en",
    },
  };
}

export function persistSlice(partial: Partial<GymData>): void {
  const current = loadGymData();
  storageService.save({ ...current, ...partial });
}
