import * as React from 'react';
import type { CalculationInputs, CalculationResults } from '../utils/calculations';
import { calculateCompoundInterestScenarios } from '../utils/calculations';
import CompoundInterestForm from './CompoundInterestForm';
import ResultsChart from './ResultsChart';
import ResultsTable from './ResultsTable';
const { useState } = React;

export default function App() {
  const [results, setResults] = useState<CalculationResults | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastInputs, setLastInputs] = useState<CalculationInputs | null>(null);

  const handleCalculate = async (inputs: CalculationInputs) => {
    setIsLoading(true);
    setLastInputs(inputs);
    
    // Simular un pequeño delay para mostrar el loading
    setTimeout(() => {
      const calculatedResults = calculateCompoundInterestScenarios(inputs);
      setResults(calculatedResults);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="space-y-8">

        <CompoundInterestForm 
          onCalculate={handleCalculate}
          isLoading={isLoading}
        />

        {results && lastInputs && (
          <div className="space-y-8 animate-fade-in">
            <ResultsChart 
              results={results}
              baseRate={lastInputs.annualInterestRate}
              varianceRate={lastInputs.varianceRate}
              inflationRate={lastInputs.inflationRate}
            />
            
            <ResultsTable 
              results={results}
              baseRate={lastInputs.annualInterestRate}
              varianceRate={lastInputs.varianceRate}
              inflationRate={lastInputs.inflationRate}
            />
          </div>
        )}

        <div className="text-center text-sm text-gray-500 mt-12 p-6 bg-white/50 rounded-lg">
          <p className="mb-2">
            <strong>Disclaimer:</strong> Esta calculadora es solo para fines educativos e informativos.
          </p>
          <p>
            Los resultados son proyecciones basadas en los datos ingresados y no constituyen 
            asesoramiento financiero. Las inversiones reales pueden tener riesgos y rendimientos diferentes.
          </p>
        </div>
    </div>
  );
}
