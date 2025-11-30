import React, { useState, useEffect } from 'react';
import { InputSection } from './components/InputSection';
import { ReportSection } from './components/ReportSection';
import { InputData, CalculationResult, ReportContent, CalculationStatus } from './types';
import { calculateTuutti } from './utils/calculations';
import { generateTheoreticalFoundation } from './services/aiService';
import { HardHat } from 'lucide-react';

const INITIAL_DATA: InputData = {
  depthX: 0,
  ageT: 0,
  coverProj: 0,
  coverReal: 0,
  vup: 50,
};

export default function App() {
  const [data, setData] = useState<InputData>(INITIAL_DATA);
  const [results, setResults] = useState<CalculationResult | null>(null);
  const [reportContent, setReportContent] = useState<ReportContent>({ theoreticalFoundation: '' });
  const [status, setStatus] = useState<CalculationStatus>(CalculationStatus.IDLE);

  const handleInputChange = (key: keyof InputData, value: number) => {
    setData((prev) => ({ ...prev, [key]: value }));
    // Reset results if critical inputs change significantly to avoid mismatch? 
    // Usually better to keep old results until user recalculates, or auto-calculate.
    // We'll stick to manual "Calculate" button for clear "Event" based report generation.
  };

  const handleCalculate = async () => {
    try {
      setStatus(CalculationStatus.CALCULATING);
      
      // 1. Perform Math (Synchronous, Client-side)
      const mathResults = calculateTuutti(data);
      setResults(mathResults);

      // 2. Fetch AI Content (Async)
      // We do this after math to ensure the prompt has the latest data if we needed to inject results,
      // though the prompt mainly relies on X and T.
      const foundationText = await generateTheoreticalFoundation(data.depthX, data.ageT);
      
      setReportContent({
        theoreticalFoundation: foundationText
      });

      setStatus(CalculationStatus.COMPLETE);
    } catch (error) {
      console.error("Calculation Error", error);
      alert(error instanceof Error ? error.message : "Erro desconhecido");
      setStatus(CalculationStatus.IDLE);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="bg-slate-900 text-white shadow-lg no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <HardHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Calculadora de Carbonatação</h1>
              <p className="text-xs text-slate-400">Patologia & Engenharia Diagnóstica</p>
            </div>
          </div>
          <div className="text-sm text-slate-400 hidden sm:block">
             v1.0 • Modelo de Carbonatação
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-4 xl:col-span-3">
            <InputSection 
              data={data} 
              onChange={handleInputChange} 
              onCalculate={handleCalculate}
              isCalculating={status === CalculationStatus.CALCULATING}
            />
          </div>

          {/* Right Column: Report */}
          <div className="lg:col-span-8 xl:col-span-9 h-full min-h-[600px]">
            {results && status === CalculationStatus.COMPLETE ? (
              <ReportSection 
                data={data} 
                results={results} 
                content={reportContent} 
              />
            ) : (
              // Empty State
              <div className="bg-white rounded-xl border border-slate-200 border-dashed h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center">
                {status === CalculationStatus.CALCULATING ? (
                  <div className="animate-pulse flex flex-col items-center">
                    <div className="h-12 w-12 bg-indigo-100 rounded-full mb-4 flex items-center justify-center">
                      <div className="h-6 w-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    <p className="text-slate-600 font-medium">Processando modelo matemático...</p>
                    <p className="text-sm mt-2">Consultando IA para fundamentação teórica.</p>
                  </div>
                ) : (
                  <>
                    <HardHat className="w-16 h-16 mb-4 opacity-20" />
                    <h3 className="text-lg font-medium text-slate-600">Aguardando Dados</h3>
                    <p className="max-w-md mt-2">
                      Preencha os dados de vistoria ao lado e clique em "Calcular" para gerar o relatório técnico de vida útil.
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}