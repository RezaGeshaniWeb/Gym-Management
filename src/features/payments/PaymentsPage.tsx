"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { EmptyState } from "@/components/EmptyState";
import { IconPlus } from "@/components/icons";
import { StatCard } from "@/components/StatCard";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useMembersStore } from "@/store/membersStore";
import { usePaymentsStore } from "@/store/paymentsStore";
import { useSettingsStore } from "@/store/settingsStore";
import type { Payment, PaymentMethod } from "@/types";
import {
  formatCurrency,
  formatDate,
  formatNumber,
  isSameMonth,
  todayISODate,
} from "@/utils/dates";
import { validatePaymentForm } from "@/utils/validation";

export function PaymentsPage() {
  const { t } = useTranslation("payments");
  const { t: tc } = useTranslation("common");
  const { t: tv } = useTranslation("validation");
  const language = useSettingsStore((s) => s.language);
  const members = useMembersStore((s) => s.members);
  const payments = usePaymentsStore((s) => s.payments);
  const addPayment = usePaymentsStore((s) => s.addPayment);
  const updatePayment = usePaymentsStore((s) => s.updatePayment);
  const deletePayment = usePaymentsStore((s) => s.deletePayment);
  const getMonthlyRevenue = usePaymentsStore((s) => s.getMonthlyRevenue);

  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Payment | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [memberId, setMemberId] = useState("");
  const [amount, setAmount] = useState(0);
  const [paymentDate, setPaymentDate] = useState(todayISODate());
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (formOpen) {
      setMemberId(editing?.memberId ?? "");
      setAmount(editing?.amount ?? 0);
      setPaymentDate(editing?.paymentDate ?? todayISODate());
      setPaymentMethod(editing?.paymentMethod ?? "cash");
      setNotes(editing?.notes ?? "");
      setErrors({});
    }
  }, [formOpen, editing]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...payments]
      .sort((a, b) => (a.paymentDate < b.paymentDate ? 1 : -1))
      .filter((p) => {
        if (!q) return true;
        const member = members.find((m) => m.id === p.memberId);
        return (
          member?.fullName.toLowerCase().includes(q) ||
          p.notes.toLowerCase().includes(q)
        );
      });
  }, [payments, search, members]);

  const monthCount = payments.filter((p) => isSameMonth(p.paymentDate)).length;
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

  const memberName = (id: string) =>
    members.find((m) => m.id === id)?.fullName ?? tc("na");

  const handleSave = () => {
    const result = validatePaymentForm({
      memberId,
      amount,
      paymentDate,
      paymentMethod,
    });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    const payload = {
      memberId,
      amount: Number(amount),
      paymentDate,
      paymentMethod,
      notes: notes.trim(),
    };
    if (editing) updatePayment(editing.id, payload);
    else addPayment(payload);
    setFormOpen(false);
    setEditing(null);
  };

  return (
    <DashboardShell title={t("title")}>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <p className="text-[var(--app-muted)]">{t("subtitle")}</p>
        <Button
          variant="contained"
          startIcon={<IconPlus size={16} />}
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          {t("recordPayment")}
        </Button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard
          title={t("monthlyRevenue")}
          value={formatCurrency(getMonthlyRevenue(), language)}
          accent="bg-brand-600"
        />
        <StatCard
          title={t("totalRevenue")}
          value={formatCurrency(totalRevenue, language)}
          accent="bg-indigo-600"
        />
        <StatCard
          title={t("paymentCount")}
          value={formatNumber(monthCount, language)}
          accent="bg-sky-600"
        />
      </div>

      <div className="mb-4">
        <TextField
          size="small"
          fullWidth
          placeholder={t("searchPlaceholder")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState message={payments.length === 0 ? t("empty") : tc("noResults")} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)]">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t("member")}</TableCell>
                <TableCell>{t("amount")}</TableCell>
                <TableCell>{t("paymentDate")}</TableCell>
                <TableCell>{t("paymentMethod")}</TableCell>
                <TableCell>{t("notes")}</TableCell>
                <TableCell align="right">{tc("actions")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell>{memberName(p.memberId)}</TableCell>
                  <TableCell>{formatCurrency(p.amount, language)}</TableCell>
                  <TableCell>{formatDate(p.paymentDate, language)}</TableCell>
                  <TableCell>{t(p.paymentMethod)}</TableCell>
                  <TableCell>{p.notes || "—"}</TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      onClick={() => {
                        setEditing(p);
                        setFormOpen(true);
                      }}
                    >
                      {tc("edit")}
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => setDeleteId(p.id)}
                    >
                      {tc("delete")}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={formOpen} onClose={() => setFormOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>
          {editing ? t("editPayment") : t("recordPayment")}
        </DialogTitle>
        <DialogContent className="!flex !flex-col !gap-3 !pt-2">
          <FormControl fullWidth error={Boolean(errors.memberId)}>
            <InputLabel>{t("member")}</InputLabel>
            <Select
              label={t("member")}
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
            >
              {members.map((m) => (
                <MenuItem key={m.id} value={m.id}>
                  {m.fullName}
                </MenuItem>
              ))}
            </Select>
            {errors.memberId && (
              <FormHelperText>{tv(errors.memberId)}</FormHelperText>
            )}
          </FormControl>
          <TextField
            label={t("amount")}
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            error={Boolean(errors.amount)}
            helperText={errors.amount ? tv(errors.amount) : undefined}
            fullWidth
          />
          <TextField
            label={t("paymentDate")}
            type="date"
            InputLabelProps={{ shrink: true }}
            value={paymentDate}
            onChange={(e) => setPaymentDate(e.target.value)}
            error={Boolean(errors.paymentDate)}
            helperText={errors.paymentDate ? tv(errors.paymentDate) : undefined}
            fullWidth
          />
          <FormControl fullWidth error={Boolean(errors.paymentMethod)}>
            <InputLabel>{t("paymentMethod")}</InputLabel>
            <Select
              label={t("paymentMethod")}
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value as PaymentMethod)
              }
            >
              <MenuItem value="cash">{t("cash")}</MenuItem>
              <MenuItem value="card">{t("card")}</MenuItem>
              <MenuItem value="transfer">{t("transfer")}</MenuItem>
            </Select>
            {errors.paymentMethod && (
              <FormHelperText>{tv(errors.paymentMethod)}</FormHelperText>
            )}
          </FormControl>
          <TextField
            label={t("notes")}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            multiline
            minRows={2}
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setFormOpen(false)}>{tc("cancel")}</Button>
          <Button variant="contained" onClick={handleSave}>
            {tc("save")}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteId)}
        message={t("deleteConfirm")}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) deletePayment(deleteId);
          setDeleteId(null);
        }}
      />
    </DashboardShell>
  );
}
