import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { CalculationResult, InputData } from '../types';

interface ProgressionChartProps {
  data: InputData;
  results: CalculationResult;
}

export const ProgressionChart: React.FC<ProgressionChartProps> = ({ data, results }) => {
  // Generate data points for the curve x = K * sqrt(t)
  // We want to show from t=0 up to max(VUP, tTotalReal) + 10 years buffer
  const maxYear = Math.max(data.vup, results.tTotalReal, 50) + 10;
  
  const chartData = [];
  const step = Math.max(1, Math.floor(maxYear / 50)); // Optimize number of points

  for (let t = 0; t <= maxYear; t += step) {
    chartData.push({
      time: t,
      depth: results.k * Math.sqrt(t),
      limitReal: data.coverReal,
      limitProj: data.coverProj,
    });
  }

  return (
    <div className="h-80 w-full mt-6 mb-8 print-break-inside-avoid">
      <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">
        Gráfico de Evolução da Carbonatação
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis 
            dataKey="time" 
            label={{ value: 'Tempo (anos)', position: 'insideBottomRight', offset: -5 }} 
            tick={{fontSize: 12}}
          />
          <YAxis 
            label={{ value: 'Profundidade (mm)', angle: -90, position: 'insideLeft' }} 
            reversed // Usually depth is shown going down, but standard charts go up. Keeping it standard up for clarity x vs t
            tick={{fontSize: 12}}
          />
          <Tooltip 
            formatter={(value: number) => [`${value.toFixed(2)} mm`, 'Profundidade']}
            labelFormatter={(label) => `Ano ${label}`}
          />
          <Legend wrapperStyle={{fontSize: '12px'}}/>
          
          <ReferenceLine y={data.coverReal} label="Cobrimento Real" stroke="red" strokeDasharray="3 3" />
          <ReferenceLine y={data.coverProj} label="Cobrimento Projeto" stroke="green" strokeDasharray="3 3" />
          
          {/* Main Curve */}
          <Line 
            type="monotone" 
            dataKey="depth" 
            stroke="#4f46e5" 
            name="Frente de Carbonatação" 
            strokeWidth={2}
            dot={false}
          />
          
          {/* Current Status Dot */}
          <ReferenceLine x={data.ageT} stroke="gray" strokeDasharray="5 5" label="Idade Atual" />
        </LineChart>
      </ResponsiveContainer>
      <p className="text-xs text-center text-slate-400 mt-2 italic">
        {'Curva teórica baseada no modelo $x = K \\sqrt{t}$'}
      </p>
    </div>
  );
};