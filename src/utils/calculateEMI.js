/**
 * Calculates EMI for a reducing-balance loan.
 * @param {number} principal Loan amount
 * @param {number} annualRate Annual interest rate in percent
 * @param {number} months Number of monthly instalments
 */
export function calculateEMI(principal, annualRate, months) {
  if (![principal, annualRate, months].every(Number.isFinite)) return null;
  if (principal <= 0 || annualRate < 0 || months <= 0) return null;

  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / months;

  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}
