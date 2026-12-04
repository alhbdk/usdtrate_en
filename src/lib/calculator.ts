export type CalculationInput = { principal: number; rate: number; rateType: "APR" | "APY"; duration: number; unit: "days" | "months" | "years"; compounding: "daily" | "monthly" | "quarterly" | "yearly" };
export function calculateReturn(input: CalculationInput) {
  const days = input.duration * (input.unit === "years" ? 365 : input.unit === "months" ? 30.4375 : 1);
  const annual = input.rate / 100;
  const periods = { daily: 365, monthly: 12, quarterly: 4, yearly: 1 }[input.compounding];
  const finalBalance = input.rateType === "APY" ? input.principal * Math.pow(1 + annual, days / 365) : input.principal * Math.pow(1 + annual / periods, periods * days / 365);
  return { days, finalBalance, interest: finalBalance - input.principal };
}
