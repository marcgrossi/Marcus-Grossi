import React from 'react';
import { InputData } from '../types';
import { Ruler, Clock, ShieldCheck, Target } from 'lucide-react';

interface InputSectionProps {
  data: InputData;
  onChange: (key: keyof InputData, value: number) => void;
  onCalculate: () => void;
  isCalculating: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({
  data,
  onChange,
  onCalculate,
  isCalculating,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, key: keyof InputData) => {
    const val = parseFloat(e.target.value);
    onChange(key, isNaN(val) ? 0 : val);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col no-print">
      <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
        <Ruler className="w-5 h-5 text-indigo-600" />
        Dados de Inspeção
      </h2>

      <div className="space-y-5 flex-grow">
        
        {/* Profundidade de Carbonatação */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Profundidade de Carbonatação
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.1"
              min="0"
              value={data.depthX || ''}
              onChange={(e) => handleChange(e, 'depthX')}
              className="w-full pl-3 pr-10 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              placeholder="Ex: 15.5"
            />
            <span className="absolute right-3 top-2 text-slate-400 text-sm">mm</span>
          </div>
        </div>

        {/* Idade da Estrutura */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Idade da Estrutura
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Clock className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="number"
              step="0.5"
              min="0.1"
              value={data.ageT || ''}
              onChange={(e) => handleChange(e, 'ageT')}
              className="w-full pl-10 pr-12 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              placeholder="Ex: 12"
            />
            <span className="absolute right-3 top-2 text-slate-400 text-sm">anos</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Cobrimento de Projeto */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Cobrimento Projeto
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <ShieldCheck className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="number"
                step="1"
                min="0"
                value={data.coverProj || ''}
                onChange={(e) => handleChange(e, 'coverProj')}
                className="w-full pl-10 pr-10 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="Ex: 30"
              />
              <span className="absolute right-3 top-2 text-slate-400 text-sm">mm</span>
            </div>
          </div>

          {/* Cobrimento Real */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Cobrimento Real
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Target className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="number"
                step="1"
                min="0"
                value={data.coverReal || ''}
                onChange={(e) => handleChange(e, 'coverReal')}
                className="w-full pl-10 pr-10 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="Ex: 25"
              />
              <span className="absolute right-3 top-2 text-slate-400 text-sm">mm</span>
            </div>
          </div>
        </div>

        {/* VUP */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Vida Útil de Projeto (VUP)
          </label>
          <div className="relative">
            <input
              type="number"
              step="1"
              min="1"
              value={data.vup || ''}
              onChange={(e) => handleChange(e, 'vup')}
              className="w-full pl-3 pr-12 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              placeholder="Ex: 50"
            />
            <span className="absolute right-3 top-2 text-slate-400 text-sm">anos</span>
          </div>
        </div>

      </div>

      <div className="mt-8">
        <button
          onClick={onCalculate}
          disabled={isCalculating || !data.depthX || !data.ageT}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {isCalculating ? 'Processando...' : 'Calcular e Gerar Relatório'}
        </button>
      </div>
    </div>
  );
};