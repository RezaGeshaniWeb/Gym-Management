"use client";

import {
  Alert,
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { EmptyState } from "@/components/EmptyState";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useAttendanceStore } from "@/store/attendanceStore";
import { useMembersStore } from "@/store/membersStore";
import { useSettingsStore } from "@/store/settingsStore";
import { formatDate, formatDateTime } from "@/utils/dates";

export function AttendancePage() {
  const { t } = useTranslation("attendance");
  const { t: tc } = useTranslation("common");
  const language = useSettingsStore((s) => s.language);
  const members = useMembersStore((s) => s.members);
  const attendance = useAttendanceStore((s) => s.attendance);
  const checkIn = useAttendanceStore((s) => s.checkIn);
  const checkOut = useAttendanceStore((s) => s.checkOut);
  const getTodayAttendance = useAttendanceStore((s) => s.getTodayAttendance);

  const [memberId, setMemberId] = useState("");
  const [historyQuery, setHistoryQuery] = useState("");
  const [snack, setSnack] = useState<{ msg: string; severity: "success" | "error" } | null>(
    null
  );

  const todayList = getTodayAttendance();

  const history = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    return [...attendance]
      .sort((a, b) => (a.checkInTime < b.checkInTime ? 1 : -1))
      .filter((a) => {
        if (!q) return true;
        const member = members.find((m) => m.id === a.memberId);
        return member?.fullName.toLowerCase().includes(q);
      });
  }, [attendance, historyQuery, members]);

  const memberName = (id: string) =>
    members.find((m) => m.id === id)?.fullName ?? tc("na");

  const handleCheckIn = () => {
    if (!memberId) return;
    const result = checkIn(memberId);
    if (!result.ok) {
      setSnack({
        msg: t(result.reason ?? "duplicateCheckIn"),
        severity: "error",
      });
      return;
    }
    setSnack({ msg: t("checkInSuccess"), severity: "success" });
  };

  const handleCheckOut = () => {
    if (!memberId) return;
    const result = checkOut(memberId);
    if (!result.ok) {
      setSnack({
        msg: t(result.reason ?? "noCheckIn"),
        severity: "error",
      });
      return;
    }
    setSnack({ msg: t("checkOutSuccess"), severity: "success" });
  };

  return (
    <DashboardShell title={t("title")}>
      <p className="mb-6 text-[var(--app-muted)]">{t("subtitle")}</p>

      <div className="mb-6 rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)] p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <FormControl fullWidth className="md:!max-w-sm">
            <InputLabel>{t("selectMember")}</InputLabel>
            <Select
              label={t("selectMember")}
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
            >
              {members.map((m) => (
                <MenuItem key={m.id} value={m.id}>
                  {m.fullName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <div className="flex gap-2">
            <Button
              variant="contained"
              onClick={handleCheckIn}
              disabled={!memberId}
            >
              {t("checkIn")}
            </Button>
            <Button
              variant="outlined"
              onClick={handleCheckOut}
              disabled={!memberId}
            >
              {t("checkOut")}
            </Button>
          </div>
        </div>
      </div>

      <Typography variant="h6" className="!mb-3">
        {t("todayList")}
      </Typography>
      {todayList.length === 0 ? (
        <EmptyState message={t("emptyToday")} />
      ) : (
        <div className="mb-8 overflow-x-auto rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)]">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t("member")}</TableCell>
                <TableCell>{t("checkInTime")}</TableCell>
                <TableCell>{t("checkOutTime")}</TableCell>
                <TableCell>{tc("status")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {todayList.map((a) => (
                <TableRow key={a.id} hover>
                  <TableCell>{memberName(a.memberId)}</TableCell>
                  <TableCell>{formatDateTime(a.checkInTime, language)}</TableCell>
                  <TableCell>
                    {a.checkOutTime
                      ? formatDateTime(a.checkOutTime, language)
                      : "—"}
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      color={a.checkOutTime ? "default" : "success"}
                      label={a.checkOutTime ? t("statusOut") : t("statusIn")}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Typography variant="h6">{t("history")}</Typography>
        <TextField
          size="small"
          placeholder={t("searchHistory")}
          value={historyQuery}
          onChange={(e) => setHistoryQuery(e.target.value)}
          className="sm:!min-w-[280px]"
        />
      </div>
      {history.length === 0 ? (
        <EmptyState message={t("emptyHistory")} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)]">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t("member")}</TableCell>
                <TableCell>{t("date")}</TableCell>
                <TableCell>{t("checkInTime")}</TableCell>
                <TableCell>{t("checkOutTime")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {history.map((a) => (
                <TableRow key={a.id} hover>
                  <TableCell>{memberName(a.memberId)}</TableCell>
                  <TableCell>{formatDate(a.date, language)}</TableCell>
                  <TableCell>{formatDateTime(a.checkInTime, language)}</TableCell>
                  <TableCell>
                    {a.checkOutTime
                      ? formatDateTime(a.checkOutTime, language)
                      : "—"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Snackbar
        open={Boolean(snack)}
        autoHideDuration={3000}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        {snack ? (
          <Alert severity={snack.severity} onClose={() => setSnack(null)}>
            {snack.msg}
          </Alert>
        ) : undefined}
      </Snackbar>
    </DashboardShell>
  );
}
