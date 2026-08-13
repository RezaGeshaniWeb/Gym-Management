"use client";

import { useEffect, useState } from "react";
import { useAttendanceStore } from "@/store/attendanceStore";
import { useMembersStore } from "@/store/membersStore";
import { usePaymentsStore } from "@/store/paymentsStore";
import { usePlansStore } from "@/store/plansStore";
import { useSettingsStore } from "@/store/settingsStore";

export function useHydrateStores(): boolean {
  const [ready, setReady] = useState(false);
  const hydrateSettings = useSettingsStore((s) => s.hydrate);
  const hydrateMembers = useMembersStore((s) => s.hydrate);
  const hydratePlans = usePlansStore((s) => s.hydrate);
  const hydrateAttendance = useAttendanceStore((s) => s.hydrate);
  const hydratePayments = usePaymentsStore((s) => s.hydrate);

  useEffect(() => {
    hydrateSettings();
    hydratePlans();
    hydrateMembers();
    hydrateAttendance();
    hydratePayments();
    setReady(true);
  }, [
    hydrateSettings,
    hydrateMembers,
    hydratePlans,
    hydrateAttendance,
    hydratePayments,
  ]);

  return ready;
}
