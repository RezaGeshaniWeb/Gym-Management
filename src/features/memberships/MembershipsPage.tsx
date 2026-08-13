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
  Snackbar,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Chip,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { EmptyState } from "@/components/EmptyState";
import { IconPlus } from "@/components/icons";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useMembersStore } from "@/store/membersStore";
import { usePlansStore } from "@/store/plansStore";
import { useSettingsStore } from "@/store/settingsStore";
import type { MembershipPlan } from "@/types";
import { formatCurrency, todayISODate } from "@/utils/dates";
import { usePlanDisplayName } from "@/utils/planName";
import { validatePlanForm } from "@/utils/validation";

export function MembershipsPage() {
  const { t } = useTranslation("memberships");
  const { t: tc } = useTranslation("common");
  const { t: tv } = useTranslation("validation");
  const language = useSettingsStore((s) => s.language);
  const plans = usePlansStore((s) => s.plans);
  const addPlan = usePlansStore((s) => s.addPlan);
  const updatePlan = usePlansStore((s) => s.updatePlan);
  const deletePlan = usePlansStore((s) => s.deletePlan);
  const members = useMembersStore((s) => s.members);
  const assignPlan = useMembersStore((s) => s.assignPlan);
  const planName = usePlanDisplayName();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<MembershipPlan | null>(null);
  const [name, setName] = useState("");
  const [durationMonths, setDurationMonths] = useState(1);
  const [price, setPrice] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [assignOpen, setAssignOpen] = useState(false);
  const [assignMemberId, setAssignMemberId] = useState("");
  const [assignPlanId, setAssignPlanId] = useState("");
  const [assignStart, setAssignStart] = useState(todayISODate());
  const [snack, setSnack] = useState("");

  useEffect(() => {
    if (formOpen) {
      setName(editing?.name ?? "");
      setDurationMonths(editing?.durationMonths ?? 1);
      setPrice(editing?.price ?? 0);
      setErrors({});
    }
  }, [formOpen, editing]);

  const handleSave = () => {
    const result = validatePlanForm({ name, durationMonths, price });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    if (editing) {
      updatePlan(editing.id, {
        name: name.trim(),
        durationMonths: Number(durationMonths),
        price: Number(price),
        nameKey: editing.isDefault ? editing.nameKey : name.trim(),
      });
    } else {
      addPlan({
        name: name.trim(),
        durationMonths: Number(durationMonths),
        price: Number(price),
      });
    }
    setFormOpen(false);
    setEditing(null);
  };

  const handleAssign = () => {
    if (!assignMemberId || !assignPlanId) return;
    assignPlan(assignMemberId, assignPlanId, assignStart);
    setAssignOpen(false);
    setSnack(t("assignSuccess"));
  };

  return (
    <DashboardShell title={t("title")}>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <p className="text-[var(--app-muted)]">{t("subtitle")}</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outlined" onClick={() => setAssignOpen(true)}>
            {t("assignToMember")}
          </Button>
          <Button
            variant="contained"
            startIcon={<IconPlus size={16} />}
            onClick={() => {
              setEditing(null);
              setFormOpen(true);
            }}
          >
            {t("addPlan")}
          </Button>
        </div>
      </div>

      {plans.length === 0 ? (
        <EmptyState message={t("empty")} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)]">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t("planName")}</TableCell>
                <TableCell>{t("durationMonths")}</TableCell>
                <TableCell>{t("price")}</TableCell>
                <TableCell>{tc("status")}</TableCell>
                <TableCell align="right">{tc("actions")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {plans.map((plan) => (
                <TableRow key={plan.id} hover>
                  <TableCell className="!font-semibold">{planName(plan)}</TableCell>
                  <TableCell>
                    {plan.durationMonths} {t("months")}
                  </TableCell>
                  <TableCell>{formatCurrency(plan.price, language)}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={plan.isDefault ? t("default") : t("custom")}
                      color={plan.isDefault ? "primary" : "default"}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      onClick={() => {
                        setEditing(plan);
                        setFormOpen(true);
                      }}
                    >
                      {tc("edit")}
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => setDeleteId(plan.id)}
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
        <DialogTitle>{editing ? t("editPlan") : t("addPlan")}</DialogTitle>
        <DialogContent className="!flex !flex-col !gap-3 !pt-2">
          <TextField
            label={t("planName")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={Boolean(errors.name)}
            helperText={errors.name ? tv(errors.name) : undefined}
            fullWidth
            disabled={Boolean(editing?.isDefault)}
          />
          <TextField
            label={t("durationMonths")}
            type="number"
            value={durationMonths}
            onChange={(e) => setDurationMonths(Number(e.target.value))}
            error={Boolean(errors.durationMonths)}
            helperText={
              errors.durationMonths ? tv(errors.durationMonths) : undefined
            }
            fullWidth
          />
          <TextField
            label={t("price")}
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            error={Boolean(errors.price)}
            helperText={errors.price ? tv(errors.price) : undefined}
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

      <Dialog open={assignOpen} onClose={() => setAssignOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{t("assignToMember")}</DialogTitle>
        <DialogContent className="!flex !flex-col !gap-3 !pt-2">
          <FormControl fullWidth>
            <InputLabel>{t("selectMember")}</InputLabel>
            <Select
              label={t("selectMember")}
              value={assignMemberId}
              onChange={(e) => setAssignMemberId(e.target.value)}
            >
              {members.map((m) => (
                <MenuItem key={m.id} value={m.id}>
                  {m.fullName}
                </MenuItem>
              ))}
            </Select>
            {members.length === 0 && (
              <FormHelperText>{tc("noResults")}</FormHelperText>
            )}
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>{t("selectPlan")}</InputLabel>
            <Select
              label={t("selectPlan")}
              value={assignPlanId}
              onChange={(e) => setAssignPlanId(e.target.value)}
            >
              {plans.map((p) => (
                <MenuItem key={p.id} value={p.id}>
                  {planName(p)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label={t("startDate")}
            type="date"
            InputLabelProps={{ shrink: true }}
            value={assignStart}
            onChange={(e) => setAssignStart(e.target.value)}
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignOpen(false)}>{tc("cancel")}</Button>
          <Button
            variant="contained"
            onClick={handleAssign}
            disabled={!assignMemberId || !assignPlanId}
          >
            {t("assign")}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteId)}
        message={t("deleteConfirm")}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) deletePlan(deleteId);
          setDeleteId(null);
        }}
      />

      <Snackbar
        open={Boolean(snack)}
        autoHideDuration={2500}
        onClose={() => setSnack("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" onClose={() => setSnack("")}>
          {snack}
        </Alert>
      </Snackbar>
    </DashboardShell>
  );
}
