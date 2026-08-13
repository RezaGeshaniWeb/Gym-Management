import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enCommon from "@/i18n/locales/en/common.json";
import enDashboard from "@/i18n/locales/en/dashboard.json";
import enMembers from "@/i18n/locales/en/members.json";
import enMemberships from "@/i18n/locales/en/memberships.json";
import enAttendance from "@/i18n/locales/en/attendance.json";
import enPayments from "@/i18n/locales/en/payments.json";
import enReports from "@/i18n/locales/en/reports.json";
import enValidation from "@/i18n/locales/en/validation.json";
import enTheme from "@/i18n/locales/en/theme.json";

import faCommon from "@/i18n/locales/fa/common.json";
import faDashboard from "@/i18n/locales/fa/dashboard.json";
import faMembers from "@/i18n/locales/fa/members.json";
import faMemberships from "@/i18n/locales/fa/memberships.json";
import faAttendance from "@/i18n/locales/fa/attendance.json";
import faPayments from "@/i18n/locales/fa/payments.json";
import faReports from "@/i18n/locales/fa/reports.json";
import faValidation from "@/i18n/locales/fa/validation.json";
import faTheme from "@/i18n/locales/fa/theme.json";

const resources = {
  en: {
    common: enCommon,
    dashboard: enDashboard,
    members: enMembers,
    memberships: enMemberships,
    attendance: enAttendance,
    payments: enPayments,
    reports: enReports,
    validation: enValidation,
    theme: enTheme,
  },
  fa: {
    common: faCommon,
    dashboard: faDashboard,
    members: faMembers,
    memberships: faMemberships,
    attendance: faAttendance,
    payments: faPayments,
    reports: faReports,
    validation: faValidation,
    theme: faTheme,
  },
};

export const defaultNS = "common";

export function initI18n(language: "en" | "fa" = "en") {
  if (i18n.isInitialized) {
    void i18n.changeLanguage(language);
    return i18n;
  }

  void i18n.use(initReactI18next).init({
    resources,
    lng: language,
    fallbackLng: "en",
    defaultNS,
    ns: [
      "common",
      "dashboard",
      "members",
      "memberships",
      "attendance",
      "payments",
      "reports",
      "validation",
      "theme",
    ],
    interpolation: { escapeValue: false },
  });

  return i18n;
}

export default i18n;
