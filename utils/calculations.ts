import { InputData, CalculationResult } from '../types';

export const calculateTuutti = (data: InputData): CalculationResult => {
  const { depthX, ageT, coverProj, coverReal, vup } = data;

  // Prevent division by zero
  if (ageT <= 0) {
    throw new Error("A idade da estrutura deve ser maior que zero.");
  }

  // 1. Calculate Carbonation Coefficient (K)
  // Formula: K = x / sqrt(t)
  const k = depthX / Math.sqrt(ageT);

  // Handle case where K is 0 (no carbonation) to prevent infinity in next steps
  // Although physically K=0 implies infinite protection, we cap logic for safety or handle it.
  // If K is very small, tTotal will be huge.
  const safeK = k === 0 ? 0.0001 : k;

  // 2. Calculate Total Time to Depassivation
  // Formula: t = (c / K)^2
  const tTotalProj = Math.pow(coverProj / safeK, 2);
  const tTotalReal = Math.pow(coverReal / safeK, 2);

  // 3. Calculate Residual Service Life (RSL)
  // Formula: RSL = t_total - t_current
  const rslProj = tTotalProj - ageT;
  const rslReal = tTotalReal - ageT;

  // 4. Compliance Check
  const totalLifeReal = tTotalReal; // Effectively the same as calculated above
  const isCompliant = totalLifeReal >= vup;

  return {
    k,
    tTotalProj,
    tTotalReal,
    rslProj,
    rslReal,
    isCompliant,
    totalLifeReal
  };
};

export const formatNumber = (num: number, decimals: number = 2): string => {
  if (!isFinite(num)) return "∞";
  return num.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
};