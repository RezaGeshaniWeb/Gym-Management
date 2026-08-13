"use client";

import { create } from "zustand";
import type { Member } from "@/types";
import { loadGymData, persistSlice } from "@/store/persist";
import { addMonths, generateId, todayISODate } from "@/utils/dates";
import { usePlansStore } from "@/store/plansStore";

interface MembersState {
  members: Member[];
  hydrated: boolean;
  hydrate: () => void;
  addMember: (
    member: Omit<Member, "id">
  ) => void;
  updateMember: (id: string, updates: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  assignPlan: (memberId: string, planId: string, startDate?: string) => void;
  getMemberById: (id: string) => Member | undefined;
}

export const useMembersStore = create<MembersState>((set, get) => ({
  members: [],
  hydrated: false,

  hydrate: () => {
    const data = loadGymData();
    set({ members: data.members, hydrated: true });
  },

  addMember: (member) => {
    const next: Member = { ...member, id: generateId("member") };
    const members = [...get().members, next];
    set({ members });
    persistSlice({ members });
  },

  updateMember: (id, updates) => {
    const members = get().members.map((m) =>
      m.id === id ? { ...m, ...updates, id: m.id } : m
    );
    set({ members });
    persistSlice({ members });
  },

  deleteMember: (id) => {
    const members = get().members.filter((m) => m.id !== id);
    set({ members });
    persistSlice({ members });
  },

  assignPlan: (memberId, planId, startDate) => {
    const plan = usePlansStore.getState().getPlanById(planId);
    if (!plan) return;
    const start = startDate || todayISODate();
    const end = addMonths(start, plan.durationMonths);
    get().updateMember(memberId, {
      membershipPlanId: planId,
      membershipStartDate: start,
      membershipEndDate: end,
    });
  },

  getMemberById: (id) => get().members.find((m) => m.id === id),
}));
