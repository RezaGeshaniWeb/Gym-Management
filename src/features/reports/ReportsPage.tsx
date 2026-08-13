"use client";

import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { EmptyState } from "@/components/EmptyState";
import { StatCard } from "@/components/StatCard";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAttendanceStore } from "@/store/attendanceStore";
import { useMembersStore } from "@/store/membersStore";
import { usePaymentsStore } from "@/store/paymentsStore";
import { usePlansStore } from "@/store/plansStore";
import { useSettingsStore } from "@/store/settingsStore";
import {
  formatCurrency,
  formatDate,
  formatNumber,
  isMembershipActive,
  isSameMonth,
  isToday,
} from "@/utils/dates";
import { usePlanDisplayName } from "@/utils/planName";

export function ReportsPage() {
  const { t } = useTranslation("reports");
  const language = useSettingsStore((s) => s.language);
  const members = useMembersStore((s) => s.members);
  const plans = usePlansStore((s) => s.plans);
  const payments = usePaymentsStore((s) => s.payments);
  const attendance = useAttendanceStore((s) => s.attendance);
  const getMonthlyRevenue = usePaymentsStore((s) => s.getMonthlyRevenue);
  const planName = usePlanDisplayName();

  const activeMembers = useMemo(
    () => members.filter((m) => isMembershipActive(m.membershipEndDate)),
    [members]
  );
  const expiredMembers = useMemo(
    () => members.filter((m) => !isMembershipActive(m.membershipEndDate)),
    [members]
  );
  const monthlyPayments = useMemo(
    () => payments.filter((p) => isSameMonth(p.paymentDate)),
    [payments]
  );
  const todayAttendance = useMemo(
    () => attendance.filter((a) => isToday(a.date)),
    [attendance]
  );
  const monthAttendance = useMemo(
    () => attendance.filter((a) => isSameMonth(a.date)),
    [attendance]
  );

  const resolvePlan = (planId: string) =>
    planName(plans.find((p) => p.id === planId));

  const memberName = (id: string) =>
    members.find((m) => m.id === id)?.fullName ?? "—";

  return (
    <DashboardShell title={t("title")}>
      <p className="mb-6 text-[var(--app-muted)]">{t("subtitle")}</p>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={t("activeMembers")}
          value={formatNumber(activeMembers.length, language)}
          accent="bg-emerald-600"
        />
        <StatCard
          title={t("expiredMemberships")}
          value={formatNumber(expiredMembers.length, language)}
          accent="bg-amber-600"
        />
        <StatCard
          title={t("monthlyRevenue")}
          value={formatCurrency(getMonthlyRevenue(), language)}
          accent="bg-brand-600"
        />
        <StatCard
          title={t("checkInsToday")}
          value={formatNumber(todayAttendance.length, language)}
          accent="bg-sky-600"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card elevation={0} className="border border-[var(--app-border)]">
          <CardContent>
            <Typography variant="h6" className="!mb-3">
              {t("activeMembers")}
            </Typography>
            {activeMembers.length === 0 ? (
              <EmptyState message={t("emptyActive")} />
            ) : (
              <div className="overflow-x-auto">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>{t("memberName")}</TableCell>
                      <TableCell>{t("plan")}</TableCell>
                      <TableCell>{t("endDate")}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {activeMembers.map((m) => (
                      <TableRow key={m.id}>
                        <TableCell>{m.fullName}</TableCell>
                        <TableCell>{resolvePlan(m.membershipPlanId)}</TableCell>
                        <TableCell>
                          {formatDate(m.membershipEndDate, language)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        <Card elevation={0} className="border border-[var(--app-border)]">
          <CardContent>
            <Typography variant="h6" className="!mb-3">
              {t("expiredMemberships")}
            </Typography>
            {expiredMembers.length === 0 ? (
              <EmptyState message={t("emptyExpired")} />
            ) : (
              <div className="overflow-x-auto">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>{t("memberName")}</TableCell>
                      <TableCell>{t("plan")}</TableCell>
                      <TableCell>{t("endDate")}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {expiredMembers.map((m) => (
                      <TableRow key={m.id}>
                        <TableCell>{m.fullName}</TableCell>
                        <TableCell>{resolvePlan(m.membershipPlanId)}</TableCell>
                        <TableCell>
                          {formatDate(m.membershipEndDate, language)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        <Card elevation={0} className="border border-[var(--app-border)]">
          <CardContent>
            <Typography variant="h6" className="!mb-3">
              {t("monthlyRevenue")}
            </Typography>
            {monthlyPayments.length === 0 ? (
              <EmptyState message={t("emptyRevenue")} />
            ) : (
              <div className="overflow-x-auto">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>{t("memberName")}</TableCell>
                      <TableCell>{t("amount")}</TableCell>
                      <TableCell>{t("date")}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {monthlyPayments.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>{memberName(p.memberId)}</TableCell>
                        <TableCell>
                          {formatCurrency(p.amount, language)}
                        </TableCell>
                        <TableCell>
                          {formatDate(p.paymentDate, language)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        <Card elevation={0} className="border border-[var(--app-border)]">
          <CardContent>
            <Typography variant="h6" className="!mb-1">
              {t("attendanceReport")}
            </Typography>
            <Typography variant="body2" color="text.secondary" className="!mb-3">
              {t("checkInsMonth")}: {formatNumber(monthAttendance.length, language)}
            </Typography>
            {todayAttendance.length === 0 ? (
              <EmptyState message={t("emptyAttendance")} />
            ) : (
              <div className="overflow-x-auto">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>{t("memberName")}</TableCell>
                      <TableCell>{t("date")}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {todayAttendance.map((a) => (
                      <TableRow key={a.id}>
                        <TableCell>{memberName(a.memberId)}</TableCell>
                        <TableCell>{formatDate(a.date, language)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
