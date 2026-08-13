"use client";

import { create } from "zustand";
import type { Payment } from "@/types";
import { loadGymData, persistSlice } from "@/store/persist";
import { generateId, isSameMonth } from "@/utils/dates";

interface PaymentsState {
  payments: Payment[];
  hydrated: boolean;
  hydrate: () => void;
  addPayment: (payment: Omit<Payment, "id">) => void;
  updatePayment: (id: string, updates: Partial<Payment>) => void;
  deletePayment: (id: string) => void;
  getMonthlyRevenue: (reference?: Date) => number;
}

export const usePaymentsStore = create<PaymentsState>((set, get) => ({
  payments: [],
  hydrated: false,

  hydrate: () => {
    const data = loadGymData();
    set({ payments: data.payments, hydrated: true });
  },

  addPayment: (payment) => {
    const next: Payment = { ...payment, id: generateId("pay") };
    const payments = [...get().payments, next];
    set({ payments });
    persistSlice({ payments });
  },

  updatePayment: (id, updates) => {
    const payments = get().payments.map((p) =>
      p.id === id ? { ...p, ...updates, id: p.id } : p
    );
    set({ payments });
    persistSlice({ payments });
  },

  deletePayment: (id) => {
    const payments = get().payments.filter((p) => p.id !== id);
    set({ payments });
    persistSlice({ payments });
  },

  getMonthlyRevenue: (reference = new Date()) =>
    get()
      .payments.filter((p) => isSameMonth(p.paymentDate, reference))
      .reduce((sum, p) => sum + p.amount, 0),
}));
