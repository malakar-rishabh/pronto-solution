export type SolutionType =
  | "hybrid"
  | "solar"
  | "battery"
  | "power";

const savingsRates: Record<SolutionType, number> = {
  hybrid: 0.50,
  solar: 0.45,
  battery: 0.10,
  power: 0.15,
};

export function calculateSavings(
  monthlyCost: number,
  solution: SolutionType
) {
  const cost = Number.isFinite(monthlyCost)
    ? Math.max(0, monthlyCost)
    : 0;

  const monthlySavings = Math.round(
    cost * savingsRates[solution]
  );

  return {
    monthlySavings,
    yearlySavings: monthlySavings * 12,
  };
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}