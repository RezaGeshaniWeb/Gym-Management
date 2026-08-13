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
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { Gender, Member } from "@/types";
import { usePlansStore } from "@/store/plansStore";
import { addMonths, todayISODate } from "@/utils/dates";
import { validateMemberForm } from "@/utils/validation";
import { usePlanDisplayName } from "@/utils/planName";

export type MemberFormValues = Omit<Member, "id">;

interface MemberFormDialogProps {
  open: boolean;
  initial?: Member | null;
  onClose: () => void;
  onSubmit: (values: MemberFormValues) => void;
}

const emptyForm = (): MemberFormValues => ({
  fullName: "",
  phone: "",
  email: "",
  gender: "male",
  age: 25,
  membershipPlanId: "",
  joinDate: todayISODate(),
  membershipStartDate: todayISODate(),
  membershipEndDate: todayISODate(),
  notes: "",
});

export function MemberFormDialog({
  open,
  initial,
  onClose,
  onSubmit,
}: MemberFormDialogProps) {
  const { t } = useTranslation("members");
  const { t: tv } = useTranslation("validation");
  const { t: tc } = useTranslation("common");
  const plans = usePlansStore((s) => s.plans);
  const planName = usePlanDisplayName();
  const [form, setForm] = useState<MemberFormValues>(emptyForm());
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setForm(
        initial
          ? {
              fullName: initial.fullName,
              phone: initial.phone,
              email: initial.email,
              gender: initial.gender,
              age: initial.age,
              membershipPlanId: initial.membershipPlanId,
              joinDate: initial.joinDate,
              membershipStartDate: initial.membershipStartDate,
              membershipEndDate: initial.membershipEndDate,
              notes: initial.notes,
            }
          : emptyForm()
      );
      setErrors({});
    }
  }, [open, initial]);

  const update = <K extends keyof MemberFormValues>(
    key: K,
    value: MemberFormValues[K]
  ) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "membershipPlanId" || key === "membershipStartDate") {
        const plan = plans.find(
          (p) => p.id === (key === "membershipPlanId" ? value : next.membershipPlanId)
        );
        if (plan) {
          next.membershipEndDate = addMonths(
            key === "membershipStartDate"
              ? String(value)
              : next.membershipStartDate,
            plan.durationMonths
          );
        }
      }
      return next;
    });
  };

  const handleSubmit = () => {
    const result = validateMemberForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    onSubmit({
      ...form,
      age: Number(form.age),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initial ? t("editMember") : t("addMember")}</DialogTitle>
      <DialogContent className="!flex !flex-col !gap-3 !pt-2">
        <TextField
          label={t("fullName")}
          value={form.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          error={Boolean(errors.fullName)}
          helperText={errors.fullName ? tv(errors.fullName) : undefined}
          fullWidth
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <TextField
            label={t("phone")}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            error={Boolean(errors.phone)}
            helperText={errors.phone ? tv(errors.phone) : undefined}
            fullWidth
          />
          <TextField
            label={t("email")}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            error={Boolean(errors.email)}
            helperText={errors.email ? tv(errors.email) : undefined}
            fullWidth
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FormControl fullWidth>
            <InputLabel>{t("gender")}</InputLabel>
            <Select
              label={t("gender")}
              value={form.gender}
              onChange={(e) => update("gender", e.target.value as Gender)}
            >
              <MenuItem value="male">{t("male")}</MenuItem>
              <MenuItem value="female">{t("female")}</MenuItem>
              <MenuItem value="other">{t("other")}</MenuItem>
            </Select>
          </FormControl>
          <TextField
            label={t("age")}
            type="number"
            value={form.age}
            onChange={(e) => update("age", Number(e.target.value))}
            error={Boolean(errors.age)}
            helperText={errors.age ? tv(errors.age) : undefined}
            fullWidth
          />
        </div>
        <FormControl fullWidth error={Boolean(errors.membershipPlanId)}>
          <InputLabel>{t("plan")}</InputLabel>
          <Select
            label={t("plan")}
            value={form.membershipPlanId}
            onChange={(e) => update("membershipPlanId", e.target.value)}
          >
            {plans.map((p) => (
              <MenuItem key={p.id} value={p.id}>
                {planName(p)}
              </MenuItem>
            ))}
          </Select>
          {errors.membershipPlanId && (
            <FormHelperText>{tv(errors.membershipPlanId)}</FormHelperText>
          )}
        </FormControl>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <TextField
            label={t("joinDate")}
            type="date"
            InputLabelProps={{ shrink: true }}
            value={form.joinDate}
            onChange={(e) => update("joinDate", e.target.value)}
            error={Boolean(errors.joinDate)}
            helperText={errors.joinDate ? tv(errors.joinDate) : undefined}
            fullWidth
          />
          <TextField
            label={t("membershipStart")}
            type="date"
            InputLabelProps={{ shrink: true }}
            value={form.membershipStartDate}
            onChange={(e) => update("membershipStartDate", e.target.value)}
            error={Boolean(errors.membershipStartDate)}
            helperText={
              errors.membershipStartDate
                ? tv(errors.membershipStartDate)
                : undefined
            }
            fullWidth
          />
          <TextField
            label={t("membershipEnd")}
            type="date"
            InputLabelProps={{ shrink: true }}
            value={form.membershipEndDate}
            onChange={(e) => update("membershipEndDate", e.target.value)}
            error={Boolean(errors.membershipEndDate)}
            helperText={
              errors.membershipEndDate ? tv(errors.membershipEndDate) : undefined
            }
            fullWidth
          />
        </div>
        <TextField
          label={t("notes")}
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
          multiline
          minRows={2}
          fullWidth
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{tc("cancel")}</Button>
        <Button variant="contained" onClick={handleSubmit}>
          {tc("save")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
