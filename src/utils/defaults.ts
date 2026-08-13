import type { MembershipPlan } from "@/types";
import { generateId } from "@/utils/dates";

export function createDefaultPlans(): MembershipPlan[] {
  return [
    {
      id: "plan_monthly",
      nameKey: "monthly",
      name: "Monthly",
      durationMonths: 1,
      price: 49,
      isDefault: true,
    },
    {
      id: "plan_quarterly",
      nameKey: "quarterly",
      name: "Quarterly",
      durationMonths: 3,
      price: 129,
      isDefault: true,
    },
    {
      id: "plan_semi_annual",
      nameKey: "semiAnnual",
      name: "Semi Annual",
      durationMonths: 6,
      price: 229,
      isDefault: true,
    },
    {
      id: "plan_annual",
      nameKey: "annual",
      name: "Annual",
      durationMonths: 12,
      price: 399,
      isDefault: true,
    },
  ];
}

export { generateId };
