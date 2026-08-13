export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s()-]{7,20}$/;

export function validateRequired(
  value: string | number | null | undefined,
  key: string
): string | null {
  if (value === null || value === undefined) return key;
  if (typeof value === "string" && value.trim() === "") return key;
  return null;
}

export function validateEmail(email: string): string | null {
  if (!email.trim()) return "emailRequired";
  if (!EMAIL_RE.test(email.trim())) return "emailInvalid";
  return null;
}

export function validatePhone(phone: string): string | null {
  if (!phone.trim()) return "phoneRequired";
  if (!PHONE_RE.test(phone.trim())) return "phoneInvalid";
  return null;
}

export function validatePositiveAmount(amount: number | string): string | null {
  const n = typeof amount === "string" ? Number(amount) : amount;
  if (Number.isNaN(n)) return "amountInvalid";
  if (n <= 0) return "amountPositive";
  return null;
}

export function validateMembershipDates(
  start: string,
  end: string
): string | null {
  if (!start || !end) return "datesRequired";
  if (end < start) return "endBeforeStart";
  return null;
}

export function validateAge(age: number | string): string | null {
  const n = typeof age === "string" ? Number(age) : age;
  if (Number.isNaN(n) || n < 1 || n > 120) return "ageInvalid";
  return null;
}

export function validateMemberForm(input: {
  fullName: string;
  phone: string;
  email: string;
  age: number | string;
  membershipPlanId: string;
  joinDate: string;
  membershipStartDate: string;
  membershipEndDate: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  const nameErr = validateRequired(input.fullName, "fullNameRequired");
  if (nameErr) errors.fullName = nameErr;

  const phoneErr = validatePhone(input.phone);
  if (phoneErr) errors.phone = phoneErr;

  const emailErr = validateEmail(input.email);
  if (emailErr) errors.email = emailErr;

  const ageErr = validateAge(input.age);
  if (ageErr) errors.age = ageErr;

  const planErr = validateRequired(input.membershipPlanId, "planRequired");
  if (planErr) errors.membershipPlanId = planErr;

  const joinErr = validateRequired(input.joinDate, "joinDateRequired");
  if (joinErr) errors.joinDate = joinErr;

  const datesErr = validateMembershipDates(
    input.membershipStartDate,
    input.membershipEndDate
  );
  if (datesErr) {
    errors.membershipStartDate = datesErr;
    errors.membershipEndDate = datesErr;
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validatePlanForm(input: {
  name: string;
  durationMonths: number | string;
  price: number | string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name.trim()) errors.name = "planNameRequired";

  const months = Number(input.durationMonths);
  if (Number.isNaN(months) || months < 1) errors.durationMonths = "durationInvalid";

  const priceErr = validatePositiveAmount(input.price);
  if (priceErr) errors.price = priceErr;

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validatePaymentForm(input: {
  memberId: string;
  amount: number | string;
  paymentDate: string;
  paymentMethod: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.memberId) errors.memberId = "memberRequired";
  const amountErr = validatePositiveAmount(input.amount);
  if (amountErr) errors.amount = amountErr;
  if (!input.paymentDate) errors.paymentDate = "paymentDateRequired";
  if (!input.paymentMethod) errors.paymentMethod = "paymentMethodRequired";

  return { valid: Object.keys(errors).length === 0, errors };
}
