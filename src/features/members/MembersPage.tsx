"use client";

import {
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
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
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { EmptyState } from "@/components/EmptyState";
import { IconPlus, IconSearch } from "@/components/icons";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  MemberFormDialog,
  type MemberFormValues,
} from "@/features/members/MemberFormDialog";
import { useMembersStore } from "@/store/membersStore";
import { usePlansStore } from "@/store/plansStore";
import { useSettingsStore } from "@/store/settingsStore";
import type { Gender, Member, MemberSortField, SortDirection } from "@/types";
import { formatDate, isMembershipActive } from "@/utils/dates";
import { usePlanDisplayName } from "@/utils/planName";

export function MembersPage() {
  const { t } = useTranslation("members");
  const { t: tc } = useTranslation("common");
  const language = useSettingsStore((s) => s.language);
  const members = useMembersStore((s) => s.members);
  const addMember = useMembersStore((s) => s.addMember);
  const updateMember = useMembersStore((s) => s.updateMember);
  const deleteMember = useMembersStore((s) => s.deleteMember);
  const plans = usePlansStore((s) => s.plans);
  const planName = usePlanDisplayName();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "expired">(
    "all"
  );
  const [genderFilter, setGenderFilter] = useState<"all" | Gender>("all");
  const [sortField, setSortField] = useState<MemberSortField>("fullName");
  const [sortDir, setSortDir] = useState<SortDirection>("asc");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);
  const [profile, setProfile] = useState<Member | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = members.filter((m) => {
      const matchesSearch =
        !q ||
        m.fullName.toLowerCase().includes(q) ||
        m.phone.toLowerCase().includes(q);
      const active = isMembershipActive(m.membershipEndDate);
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && active) ||
        (statusFilter === "expired" && !active);
      const matchesGender =
        genderFilter === "all" || m.gender === genderFilter;
      return matchesSearch && matchesStatus && matchesGender;
    });

    list = [...list].sort((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return list;
  }, [members, search, statusFilter, genderFilter, sortField, sortDir]);

  const handleSave = (values: MemberFormValues) => {
    if (editing) updateMember(editing.id, values);
    else addMember(values);
    setFormOpen(false);
    setEditing(null);
  };

  return (
    <DashboardShell title={t("title")}>
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <p className="text-[var(--app-muted)]">{t("subtitle")}</p>
        <Button
          variant="contained"
          startIcon={<IconPlus size={16} />}
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          {t("addMember")}
        </Button>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <TextField
          size="small"
          placeholder={t("searchPlaceholder")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <span className="me-2 text-[var(--app-muted)]">
                <IconSearch size={16} />
              </span>
            ),
          }}
        />
        <FormControl size="small">
          <InputLabel>{t("filterByStatus")}</InputLabel>
          <Select
            label={t("filterByStatus")}
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | "active" | "expired")
            }
          >
            <MenuItem value="all">{tc("all")}</MenuItem>
            <MenuItem value="active">{tc("active")}</MenuItem>
            <MenuItem value="expired">{tc("expired")}</MenuItem>
          </Select>
        </FormControl>
        <FormControl size="small">
          <InputLabel>{t("filterByGender")}</InputLabel>
          <Select
            label={t("filterByGender")}
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value as "all" | Gender)}
          >
            <MenuItem value="all">{tc("all")}</MenuItem>
            <MenuItem value="male">{t("male")}</MenuItem>
            <MenuItem value="female">{t("female")}</MenuItem>
            <MenuItem value="other">{t("other")}</MenuItem>
          </Select>
        </FormControl>
        <FormControl size="small">
          <InputLabel>{t("sortBy")}</InputLabel>
          <Select
            label={t("sortBy")}
            value={`${sortField}:${sortDir}`}
            onChange={(e) => {
              const [field, dir] = e.target.value.split(":") as [
                MemberSortField,
                SortDirection,
              ];
              setSortField(field);
              setSortDir(dir);
            }}
          >
            <MenuItem value="fullName:asc">{t("fullName")} ↑</MenuItem>
            <MenuItem value="fullName:desc">{t("fullName")} ↓</MenuItem>
            <MenuItem value="phone:asc">{t("phone")} ↑</MenuItem>
            <MenuItem value="joinDate:desc">{t("joinDate")} ↓</MenuItem>
            <MenuItem value="membershipEndDate:asc">{t("membershipEnd")} ↑</MenuItem>
            <MenuItem value="age:asc">{t("age")} ↑</MenuItem>
          </Select>
        </FormControl>
      </div>

      {filtered.length === 0 ? (
        <EmptyState message={members.length === 0 ? t("empty") : tc("noResults")} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)]">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t("fullName")}</TableCell>
                <TableCell>{t("phone")}</TableCell>
                <TableCell>{t("plan")}</TableCell>
                <TableCell>{t("membershipEnd")}</TableCell>
                <TableCell>{tc("status")}</TableCell>
                <TableCell align="right">{tc("actions")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((m) => {
                const active = isMembershipActive(m.membershipEndDate);
                const plan = plans.find((p) => p.id === m.membershipPlanId);
                return (
                  <TableRow key={m.id} hover>
                    <TableCell>
                      <button
                        type="button"
                        className="font-semibold text-[var(--app-accent)] hover:underline"
                        onClick={() => setProfile(m)}
                      >
                        {m.fullName}
                      </button>
                    </TableCell>
                    <TableCell>{m.phone}</TableCell>
                    <TableCell>{planName(plan)}</TableCell>
                    <TableCell>{formatDate(m.membershipEndDate, language)}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={active ? tc("active") : tc("expired")}
                        color={active ? "success" : "warning"}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <div className="flex justify-end gap-1">
                        <Button size="small" onClick={() => setProfile(m)}>
                          {tc("view")}
                        </Button>
                        <Button
                          size="small"
                          onClick={() => {
                            setEditing(m);
                            setFormOpen(true);
                          }}
                        >
                          {tc("edit")}
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          onClick={() => setDeleteId(m.id)}
                        >
                          {tc("delete")}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      <MemberFormDialog
        open={formOpen}
        initial={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSave}
      />

      <Dialog
        open={Boolean(profile)}
        onClose={() => setProfile(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{t("memberProfile")}</DialogTitle>
        <DialogContent>
          {profile && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(
                [
                  [t("fullName"), profile.fullName],
                  [t("phone"), profile.phone],
                  [t("email"), profile.email],
                  [t("gender"), t(profile.gender)],
                  [t("age"), String(profile.age)],
                  [
                    t("plan"),
                    planName(plans.find((p) => p.id === profile.membershipPlanId)),
                  ],
                  [t("joinDate"), formatDate(profile.joinDate, language)],
                  [
                    t("membershipStart"),
                    formatDate(profile.membershipStartDate, language),
                  ],
                  [
                    t("membershipEnd"),
                    formatDate(profile.membershipEndDate, language),
                  ],
                ] as const
              ).map(([label, value]) => (
                <div key={label}>
                  <Typography variant="caption" color="text.secondary">
                    {label}
                  </Typography>
                  <Typography>{value}</Typography>
                </div>
              ))}
              <div className="sm:col-span-2">
                <Typography variant="caption" color="text.secondary">
                  {t("notes")}
                </Typography>
                <Typography>{profile.notes || tc("na")}</Typography>
              </div>
            </div>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setProfile(null)}>{tc("close")}</Button>
          {profile && (
            <Button
              variant="contained"
              onClick={() => {
                setEditing(profile);
                setProfile(null);
                setFormOpen(true);
              }}
            >
              {tc("edit")}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteId)}
        message={t("deleteConfirm")}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) deleteMember(deleteId);
          setDeleteId(null);
        }}
      />
    </DashboardShell>
  );
}
