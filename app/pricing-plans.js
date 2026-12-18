export const pricingPlans = {
  starter: { name: "Starter", monthly: 12, yearly: 99 },
  business: { name: "Business", monthly: 48, yearly: 399 },
  pro: { name: "Pro", monthly: 96, yearly: 899 },
};

export function validPlanChoice(plan, billingPeriod) {
  return typeof plan === "string" && Object.hasOwn(pricingPlans, plan)
    && (billingPeriod === "monthly" || billingPeriod === "yearly");
}
