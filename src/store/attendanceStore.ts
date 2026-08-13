"use client";

import { create } from "zustand";
import type { Attendance } from "@/types";
import { loadGymData, persistSlice } from "@/store/persist";
import { generateId, nowISOTime, todayISODate } from "@/utils/dates";

interface AttendanceState {
  attendance: Attendance[];
  hydrated: boolean;
  hydrate: () => void;
  checkIn: (memberId: string) => { ok: boolean; reason?: string };
  checkOut: (memberId: string) => { ok: boolean; reason?: string };
  getTodayAttendance: () => Attendance[];
  getMemberTodayRecord: (memberId: string) => Attendance | undefined;
}

export const useAttendanceStore = create<AttendanceState>((set, get) => ({
  attendance: [],
  hydrated: false,

  hydrate: () => {
    const data = loadGymData();
    set({ attendance: data.attendance, hydrated: true });
  },

  getMemberTodayRecord: (memberId) => {
    const today = todayISODate();
    return get().attendance.find(
      (a) => a.memberId === memberId && a.date === today
    );
  },

  getTodayAttendance: () => {
    const today = todayISODate();
    return get().attendance.filter((a) => a.date === today);
  },

  checkIn: (memberId) => {
    const existing = get().getMemberTodayRecord(memberId);
    if (existing) {
      return { ok: false, reason: "duplicateCheckIn" };
    }
    const record: Attendance = {
      id: generateId("att"),
      memberId,
      date: todayISODate(),
      checkInTime: nowISOTime(),
      checkOutTime: null,
    };
    const attendance = [...get().attendance, record];
    set({ attendance });
    persistSlice({ attendance });
    return { ok: true };
  },

  checkOut: (memberId) => {
    const existing = get().getMemberTodayRecord(memberId);
    if (!existing) {
      return { ok: false, reason: "noCheckIn" };
    }
    if (existing.checkOutTime) {
      return { ok: false, reason: "alreadyCheckedOut" };
    }
    const attendance = get().attendance.map((a) =>
      a.id === existing.id ? { ...a, checkOutTime: nowISOTime() } : a
    );
    set({ attendance });
    persistSlice({ attendance });
    return { ok: true };
  },
}));
