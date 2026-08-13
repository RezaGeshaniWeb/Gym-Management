"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import {
  IconAttendance,
  IconClose,
  IconDashboard,
  IconPayment,
  IconPlan,
  IconReports,
  IconUsers,
} from "@/components/icons";

const navItems = [
  { href: "/", key: "dashboard", icon: IconDashboard },
  { href: "/members", key: "members", icon: IconUsers },
  { href: "/memberships", key: "memberships", icon: IconPlan },
  { href: "/attendance", key: "attendance", icon: IconAttendance },
  { href: "/payments", key: "payments", icon: IconPayment },
  { href: "/reports", key: "reports", icon: IconReports },
] as const;

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useTranslation("common");

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        className={`fixed inset-y-0 start-0 z-50 flex w-72 flex-col border-e border-[var(--app-border)] bg-[var(--app-sidebar)] transition-transform duration-300 lg:static lg:translate-x-0 ${
          open
            ? "translate-x-0"
            : "max-lg:-translate-x-full max-lg:rtl:translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--app-border)] px-5 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--app-accent)]">
              FitOps
            </p>
            <h1 className="text-lg font-bold text-[var(--app-fg)]">{t("appName")}</h1>
          </div>
          <button
            type="button"
            className="rounded-lg p-2 text-[var(--app-muted)] hover:bg-[var(--app-surface-2)] lg:hidden"
            onClick={onClose}
            aria-label={t("closeMenu")}
          >
            <IconClose />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          {navItems.map(({ href, key, icon: Icon }) => {
            const active =
              href === "/"
                ? pathname === "/"
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-brand-600 text-white shadow-sm"
                    : "text-[var(--app-muted)] hover:bg-[var(--app-surface-2)] hover:text-[var(--app-fg)]"
                }`}
              >
                <Icon size={18} />
                <span>{t(key)}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
