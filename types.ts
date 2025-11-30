export interface InputData {
  depthX: number; // x (mm)
  ageT: number; // t (years)
  coverProj: number; // c_proj (mm)
  coverReal: number; // c_real (mm)
  vup: number; // VUP (years)
}

export interface CalculationResult {
  k: number;
  tTotalProj: number;
  tTotalReal: number;
  rslProj: number;
  rslReal: number;
  isCompliant: boolean;
  totalLifeReal: number;
}

export interface ReportContent {
  theoreticalFoundation: string;
}

export enum CalculationStatus {
  IDLE = 'IDLE',
  CALCULATING = 'CALCULATING',
  COMPLETE = 'COMPLETE',
}