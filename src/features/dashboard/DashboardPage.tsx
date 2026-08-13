"use client";

import { Card, CardContent, Typography } from "@mui/material";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { EmptyState } from "@/components/EmptyState";
import { StatCard } from "@/components/StatCard";
import {
  IconAttendance,
  IconPayment,
  IconUsers,
} from "@/components/icons";
import { useAttendanceStore } from "@/store/attendanceStore";
import { useMembersStore } from "@/store/membersStore";
import { usePaymentsStore } from "@/store/paymentsStore";
import { useSettingsStore } from "@/store/settingsStore";
import {
  formatCurrency,
  formatDateTime,
  formatNumber,
  isMembershipActive,
  isToday,
} from "@/utils/dates";

export function DashboardPage() {
  const { t } = useTranslation("dashboard");
  const language = useSettingsStore((s) => s.language);
  const members = useMembersStore((s) => s.members);
  const attendance = useAttendanceStore((s) => s.attendance);
  const payments = usePaymentsStore((s) => s.payments);
  const monthlyRevenue = usePaymentsStore((s) => s.getMonthlyRevenue);

  const stats = useMemo(() => {
    const active = members.filter((m) =>
      isMembershipActive(m.membershipEndDate)
    ).length;
    const expired = members.length - active;
    const todayCount = attendance.filter((a) => isToday(a.date)).length;
    return {
      total: members.length,
      active,
      expired,
      todayCount,
      revenue: monthlyRevenue(),
    };
  }, [members, attendance, monthlyRevenue]);

  const recentActivity = useMemo(() => {
    const items: { id: string; label: string; time: string }[] = [];

    payments.slice(-5).forEach((p) => {
      const member = members.find((m) => m.id === p.memberId);
      items.push({
        id: `pay_${p.id}`,
        label: `${t("activityPayment")}: ${member?.fullName ?? "—"}`,
        time: p.paymentDate,
      });
    });

    attendance.slice(-5).forEach((a) => {
      const member = members.find((m) => m.id === a.memberId);
      items.push({
        id: `att_${a.id}`,
        label: `${a.checkOutTime ? t("activityCheckOut") : t("activityCheckIn")}: ${member?.fullName ?? "—"}`,
        time: a.checkOutTime ?? a.checkInTime,
      });
    });

    members.slice(-3).forEach((m) => {
      items.push({
        id: `mem_${m.id}`,
        label: `${t("activityMember")}: ${m.fullName}`,
        time: m.joinDate,
      });
    });

    return items
      .sort((a, b) => (a.time < b.time ? 1 : -1))
      .slice(0, 8);
  }, [payments, attendance, members, t]);

  return (
    <DashboardShell title={t("title")}>
      <p className="mb-6 text-[var(--app-muted)]">{t("subtitle")}</p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title={t("totalMembers")}
          value={formatNumber(stats.total, language)}
          accent="bg-brand-600"
          icon={<IconUsers size={18} />}
        />
        <StatCard
          title={t("activeMemberships")}
          value={formatNumber(stats.active, language)}
          accent="bg-emerald-600"
          icon={<IconUsers size={18} />}
        />
        <StatCard
          title={t("expiredMemberships")}
          value={formatNumber(stats.expired, language)}
          accent="bg-amber-600"
          icon={<IconUsers size={18} />}
        />
        <StatCard
          title={t("todayAttendance")}
          value={formatNumber(stats.todayCount, language)}
          accent="bg-sky-600"
          icon={<IconAttendance size={18} />}
        />
        <StatCard
          title={t("monthlyRevenue")}
          value={formatCurrency(stats.revenue, language)}
          accent="bg-indigo-600"
          icon={<IconPayment size={18} />}
        />
      </div>

      <Card
        elevation={0}
        className="mt-6 border border-[var(--app-border)] bg-[var(--app-surface)]"
      >
        <CardContent>
          <Typography variant="h6" className="!mb-4">
            {t("recentActivity")}
          </Typography>
          {recentActivity.length === 0 ? (
            <EmptyState message={t("noActivity")} />
          ) : (
            <ul className="divide-y divide-[var(--app-border)]">
              {recentActivity.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-medium">{item.label}</span>
                  <span className="text-sm text-[var(--app-muted)]">
                    {formatDateTime(item.time, language)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
