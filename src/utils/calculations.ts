export interface CalculationInputs {
  initialAmount: number;
  monthlyContribution: number;
  years: number;
  annualInterestRate: number;
  varianceRate: number;
  inflationRate: number;
  compoundingFrequency: 'daily' | 'monthly' | 'quarterly' | 'semiannual' | 'annual';
}

export interface YearlyResult {
  year: number;
  balance: number;
  totalContributions: number;
  interestEarned: number;
}

export interface CalculationResults {
  baseRate: YearlyResult[];
  lowerRate: YearlyResult[];
  upperRate: YearlyResult[];
}

const getCompoundingPeriodsPerYear = (frequency: CalculationInputs['compoundingFrequency']): number => {
  switch (frequency) {
    case 'daily': return 365;
    case 'monthly': return 12;
    case 'quarterly': return 4;
    case 'semiannual': return 2;
    case 'annual': return 1;
  }
};

const calculateCompoundInterest = (
  principal: number,
  monthlyContribution: number,
  annualRate: number,
  inflationRate: number,
  years: number,
  compoundingFrequency: CalculationInputs['compoundingFrequency']
): YearlyResult[] => {
  const results: YearlyResult[] = [];
  const periodsPerYear = getCompoundingPeriodsPerYear(compoundingFrequency);
  
  // Calcular tasa de interés real ajustada por inflación
  // Fórmula: Tasa Real = ((1 + Tasa Nominal) / (1 + Tasa Inflación)) - 1
  const realAnnualRate = ((1 + annualRate / 100) / (1 + inflationRate / 100)) - 1;
  const ratePerPeriod = realAnnualRate / periodsPerYear;
  
  let currentBalance = principal;
  let totalContributions = principal;
  
  // Calcular mes a mes para mayor precisión
  for (let year = 1; year <= years; year++) {
    for (let month = 1; month <= 12; month++) {
      // Agregar contribución mensual (excepto el primer mes del primer año)
      if (!(year === 1 && month === 1)) {
        totalContributions += monthlyContribution;
        currentBalance += monthlyContribution;
      }
      
      // Aplicar interés compuesto según la frecuencia
      if (compoundingFrequency === 'monthly' || 
          (compoundingFrequency === 'quarterly' && month % 3 === 0) ||
          (compoundingFrequency === 'semiannual' && month % 6 === 0) ||
          (compoundingFrequency === 'annual' && month === 12)) {
        currentBalance = currentBalance * (1 + ratePerPeriod);
      } else if (compoundingFrequency === 'daily') {
        // Para capitalización diaria, aplicamos la fórmula mes a mes
        const daysInMonth = 30; // Aproximación
        const dailyRate = realAnnualRate / 365;
        currentBalance = currentBalance * Math.pow(1 + dailyRate, daysInMonth);
      }
    }
    
    const interestEarned = currentBalance - totalContributions;
    
    results.push({
      year,
      balance: Math.round(currentBalance * 100) / 100,
      totalContributions: Math.round(totalContributions * 100) / 100,
      interestEarned: Math.round(interestEarned * 100) / 100,
    });
  }
  
  return results;
};

export const calculateCompoundInterestScenarios = (inputs: CalculationInputs): CalculationResults => {
  const baseRate = inputs.annualInterestRate;
  const lowerRate = baseRate - inputs.varianceRate;
  const upperRate = baseRate + inputs.varianceRate;
  
  return {
    baseRate: calculateCompoundInterest(
      inputs.initialAmount,
      inputs.monthlyContribution,
      baseRate,
      inputs.inflationRate,
      inputs.years,
      inputs.compoundingFrequency
    ),
    lowerRate: calculateCompoundInterest(
      inputs.initialAmount,
      inputs.monthlyContribution,
      lowerRate,
      inputs.inflationRate,
      inputs.years,
      inputs.compoundingFrequency
    ),
    upperRate: calculateCompoundInterest(
      inputs.initialAmount,
      inputs.monthlyContribution,
      upperRate,
      inputs.inflationRate,
      inputs.years,
      inputs.compoundingFrequency
    ),
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatPercentage = (rate: number): string => {
  return `${rate.toFixed(2)}%`;
};
