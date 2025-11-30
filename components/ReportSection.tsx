import React from 'react';
import { InputData, CalculationResult, ReportContent } from '../types';
import { formatNumber } from '../utils/calculations';
import { CheckCircle, AlertTriangle, Printer, FileText } from 'lucide-react';
import { ProgressionChart } from './ProgressionChart';

interface ReportSectionProps {
  data: InputData;
  results: CalculationResult;
  content: ReportContent;
}

export const ReportSection: React.FC<ReportSectionProps> = ({ data, results, content }) => {
  const handlePrint = () => {
    window.print();
  };

  const isCritical = results.rslReal < 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 h-full flex flex-col relative">
      {/* Header / Actions - Hidden on print */}
      <div className="p-4 border-b border-slate-100 flex justify-between items-center no-print bg-slate-50 rounded-t-xl">
        <div className="flex items-center gap-2 text-slate-600">
          <FileText className="w-5 h-5" />
          <span className="font-medium">Relatório Técnico Gerado</span>
        </div>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition shadow-sm"
        >
          <Printer className="w-4 h-4" />
          Imprimir / PDF
        </button>
      </div>

      {/* Report Content */}
      <div className="p-8 md:p-10 overflow-auto print:p-0 print:overflow-visible">
        
        {/* Report Header */}
        <div className="mb-8 border-b-2 border-slate-800 pb-4">
          <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">
            Relatório de Vida Útil Residual
          </h1>
          <p className="text-slate-500 mt-1">
            Análise de Carbonatação (Modelo de Tuutti)
          </p>
          <div className="mt-4 text-xs text-slate-400 flex justify-between">
             <span>Data: {new Date().toLocaleDateString('pt-BR')}</span>
             <span>Ref: {Math.random().toString(36).substring(7).toUpperCase()}</span>
          </div>
        </div>

        {/* 1. Inputs */}
        <section className="mb-8">
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-l-4 border-indigo-500 pl-3">
            1. Dados de Entrada (Vistoria)
          </h3>
          <div className="grid grid-cols-2 gap-y-2 text-sm text-slate-700 bg-slate-50 p-4 rounded-lg print:bg-transparent print:p-0">
            <div className="font-medium">Profundidade de Carbonatação:</div>
            <div>{formatNumber(data.depthX)} mm</div>

            <div className="font-medium">Idade da Estrutura:</div>
            <div>{formatNumber(data.ageT)} anos</div>

            <div className="font-medium">Cobrimento de Projeto:</div>
            <div>{formatNumber(data.coverProj, 0)} mm</div>

            <div className="font-medium">Cobrimento Real:</div>
            <div>{formatNumber(data.coverReal, 0)} mm</div>

            <div className="font-medium">Vida Útil de Projeto (VUP):</div>
            <div>{data.vup} anos</div>
          </div>
        </section>

        {/* 2. Technical Analysis */}
        <section className="mb-8">
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-l-4 border-indigo-500 pl-3">
            2. Análise Técnica (Resultados)
          </h3>
          <div className="space-y-4">
            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100 print:border-slate-300 print:bg-white">
              <p className="text-sm text-indigo-900 font-semibold mb-1">a) Coeficiente de Carbonatação (K):</p>
              <div className="text-2xl font-mono text-indigo-700 font-bold">
                {formatNumber(results.k, 4)} <span className="text-base font-normal text-indigo-500">mm/ano^0.5</span>
              </div>
              <p className="text-xs text-indigo-400 mt-1 italic">
                *Indica a velocidade de avanço da frente de carbonatação na estrutura analisada.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-slate-200 rounded-lg">
                <p className="text-sm font-medium text-slate-600">b) VURp (Cenário de Projeto)</p>
                <p className={`text-xl font-bold mt-1 ${results.rslProj < 0 ? 'text-red-600' : 'text-slate-800'}`}>
                  {formatNumber(results.rslProj)} anos
                </p>
                {results.rslProj < 0 && <span className="text-xs text-red-500 font-bold">ARMADURA DESPASSIVADA</span>}
              </div>

              <div className="p-4 border border-slate-200 rounded-lg bg-slate-50 print:bg-white">
                <p className="text-sm font-medium text-slate-600">c) VURr (Cenário Real)</p>
                <p className={`text-xl font-bold mt-1 ${results.rslReal < 0 ? 'text-red-600' : 'text-slate-800'}`}>
                  {formatNumber(results.rslReal)} anos
                </p>
                 {results.rslReal < 0 && <span className="text-xs text-red-500 font-bold">ARMADURA DESPASSIVADA</span>}
              </div>
            </div>
          </div>
        </section>

        {/* Chart */}
        <ProgressionChart data={data} results={results} />

        {/* 3. Compliance */}
        <section className="mb-8 break-inside-avoid">
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-l-4 border-indigo-500 pl-3">
            3. Parecer de Conformidade
          </h3>
          <div className={`p-5 rounded-lg border-l-4 ${results.isCompliant ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'} print:bg-white`}>
            <div className="flex items-start gap-3">
              {results.isCompliant ? (
                <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
              )}
              <div>
                <div className="mb-2 text-slate-700">
                  <span className="font-semibold">Previsão de Vida Útil Total (Real):</span> {formatNumber(results.totalLifeReal)} anos.
                </div>
                <div className="text-lg font-bold">
                  Status: <span className={results.isCompliant ? 'text-green-700' : 'text-red-700'}>
                    {results.isCompliant ? 'CONFORME' : 'NÃO CONFORME'}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-2">
                  {results.isCompliant 
                    ? `A estrutura deve atingir a VUP de ${data.vup} anos antes da despassivação total das armaduras (considerando o cobrimento real).`
                    : `A previsão indica que a despassivação ocorrerá antes de atingir a VUP de ${data.vup} anos. Intervenção necessária.`
                  }
                </p>
                {isCritical && (
                  <p className="mt-3 text-red-700 font-bold text-sm bg-red-100 p-2 rounded print:border print:border-red-200">
                    ATENÇÃO CRÍTICA: O valor negativo da Vida Útil Residual indica que a frente de carbonatação já atingiu ou ultrapassou a profundidade da armadura. Risco iminente ou ativo de corrosão.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Theory */}
        <section className="mb-8 break-inside-avoid">
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-l-4 border-indigo-500 pl-3">
            4. Fundamentação Teórica
          </h3>
          <div className="text-sm text-slate-700 leading-relaxed text-justify bg-slate-50 p-4 rounded-lg print:bg-white print:p-0">
            {content.theoreticalFoundation ? (
              <p>{content.theoreticalFoundation}</p>
            ) : (
              <p className="text-slate-400 italic">Gerando fundamentação técnica...</p>
            )}
          </div>
        </section>

        <footer className="mt-12 pt-6 border-t border-slate-200 text-center text-xs text-slate-400 print:text-slate-600">
          <p>Documento gerado automaticamente via Sistema Tuutti Calc.</p>
          <p>A engenharia diagnóstica requer validação por profissional habilitado.</p>
        </footer>

      </div>
    </div>
  );
};