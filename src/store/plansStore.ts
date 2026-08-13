"use client";

import { create } from "zustand";
import type { MembershipPlan } from "@/types";
import { loadGymData, persistSlice } from "@/store/persist";
import { generateId } from "@/utils/dates";

interface PlansState {
  plans: MembershipPlan[];
  hydrated: boolean;
  hydrate: () => void;
  addPlan: (plan: Omit<MembershipPlan, "id" | "isDefault" | "nameKey">) => void;
  updatePlan: (id: string, updates: Partial<MembershipPlan>) => void;
  deletePlan: (id: string) => boolean;
  getPlanById: (id: string) => MembershipPlan | undefined;
}

export const usePlansStore = create<PlansState>((set, get) => ({
  plans: [],
  hydrated: false,

  hydrate: () => {
    const data = loadGymData();
    set({ plans: data.plans, hydrated: true });
  },

  addPlan: (plan) => {
    const next: MembershipPlan = {
      ...plan,
      id: generateId("plan"),
      nameKey: plan.name,
      isDefault: false,
    };
    const plans = [...get().plans, next];
    set({ plans });
    persistSlice({ plans });
  },

  updatePlan: (id, updates) => {
    const plans = get().plans.map((p) =>
      p.id === id ? { ...p, ...updates, id: p.id } : p
    );
    set({ plans });
    persistSlice({ plans });
  },

  deletePlan: (id) => {
    const plan = get().plans.find((p) => p.id === id);
    if (!plan) return false;
    const plans = get().plans.filter((p) => p.id !== id);
    set({ plans });
    persistSlice({ plans });
    return true;
  },

  getPlanById: (id) => get().plans.find((p) => p.id === id),
}));
