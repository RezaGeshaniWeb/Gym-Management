export type Gender = "male" | "female" | "other";

export type PaymentMethod = "cash" | "card" | "transfer";

export type ThemeMode = "light" | "dark";

export type AppLocale = "en" | "fa";

export type DefaultPlanKey = "monthly" | "quarterly" | "semiAnnual" | "annual";

export interface Member {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  gender: Gender;
  age: number;
  membershipPlanId: string;
  joinDate: string;
  membershipStartDate: string;
  membershipEndDate: string;
  notes: string;
}

export interface MembershipPlan {
  id: string;
  nameKey: DefaultPlanKey | string;
  name: string;
  durationMonths: number;
  price: number;
  isDefault: boolean;
}

export interface Attendance {
  id: string;
  memberId: string;
  date: string;
  checkInTime: string;
  checkOutTime: string | null;
}

export interface Payment {
  id: string;
  memberId: string;
  amount: number;
  paymentDate: string;
  paymentMethod: PaymentMethod;
  notes: string;
}

export interface AppSettings {
  theme: ThemeMode;
  language: AppLocale;
}

export interface GymData {
  members: Member[];
  plans: MembershipPlan[];
  attendance: Attendance[];
  payments: Payment[];
  settings: AppSettings;
}

export type MemberSortField =
  | "fullName"
  | "phone"
  | "joinDate"
  | "membershipEndDate"
  | "age";

export type SortDirection = "asc" | "desc";
