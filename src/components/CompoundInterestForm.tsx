import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Input,
  Select,
  SelectItem
} from '@heroui/react';
import * as React from 'react';
import type { CalculationInputs } from '../utils/calculations';
const { useState } = React;

interface CompoundInterestFormProps {
  onCalculate: (inputs: CalculationInputs) => void;
  isLoading?: boolean;
}

const compoundingOptions = [
  { key: 'daily', label: 'Diaria' },
  { key: 'monthly', label: 'Mensual' },
  { key: 'quarterly', label: 'Trimestral' },
  { key: 'semiannual', label: 'Semestral' },
  { key: 'annual', label: 'Anual' },
];

export default function CompoundInterestForm({ onCalculate, isLoading = false }: CompoundInterestFormProps) {
  const [formData, setFormData] = useState<CalculationInputs>({
    initialAmount: 20000,
    monthlyContribution: 500,
    years: 10,
    annualInterestRate: 10,
    varianceRate: 2,
    inflationRate: 3,
    compoundingFrequency: 'daily'
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CalculationInputs, string>>>({});

  console.log('Current form data:', formData);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CalculationInputs, string>> = {};

    if (formData.initialAmount < 0) {
      newErrors.initialAmount = 'La cantidad inicial no puede ser negativa';
    }

    if (formData.monthlyContribution < 0) {
      newErrors.monthlyContribution = 'La aportación mensual no puede ser negativa';
    }

    if (formData.years <= 0 || formData.years > 100) {
      newErrors.years = 'El tiempo debe estar entre 1 y 100 años';
    }

    if (formData.annualInterestRate < 0 || formData.annualInterestRate > 50) {
      newErrors.annualInterestRate = 'La tasa de interés debe estar entre 0% y 50%';
    }

    if (formData.varianceRate < 0 || formData.varianceRate > 20) {
      newErrors.varianceRate = 'La tasa de varianza debe estar entre 0% y 20%';
    }

    if (formData.inflationRate < 0 || formData.inflationRate > 20) {
      newErrors.inflationRate = 'La tasa de inflación debe estar entre 0% y 20%';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onCalculate(formData);
    }
  };

  const handleInputChange = (field: keyof CalculationInputs, value: string | number) => {
    const newValue = field === 'compoundingFrequency' 
      ? value as CalculationInputs['compoundingFrequency']
      : typeof value === 'string' 
        ? parseFloat(value) || 0 
        : value;
    
    console.log(`Updating ${field}:`, newValue);
    
    setFormData(prev => {
      const newData = {
        ...prev,
        [field]: newValue
      };
      console.log('New form data:', newData);
      return newData;
    });
    
    // Limpiar error del campo modificado
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="flex gap-3">
        <div className="flex flex-col">
          <p className="text-2xl font-bold">Calculadora de Interés Compuesto</p>
          <p className="text-small text-default-500">
            Calcula el crecimiento de tus inversiones con diferentes escenarios
          </p>
        </div>
      </CardHeader>
      <Divider />
      <CardBody>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="number"
              label="Cantidad inicial (€)"
              placeholder="1000"
              value={formData.initialAmount.toString()}
              onChange={(e) => handleInputChange('initialAmount', e.target.value)}
              isInvalid={!!errors.initialAmount}
              errorMessage={errors.initialAmount}
              startContent={<span className="text-default-400 text-small">€</span>}
              min="0"
              step="0.01"
            />
            
            <Input
              type="number"
              label="Aportación mensual (€)"
              placeholder="100"
              value={formData.monthlyContribution.toString()}
              onChange={(e) => handleInputChange('monthlyContribution', e.target.value)}
              isInvalid={!!errors.monthlyContribution}
              errorMessage={errors.monthlyContribution}
              startContent={<span className="text-default-400 text-small">€</span>}
              min="0"
              step="0.01"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="number"
              label="Tiempo de ahorro (años)"
              placeholder="10"
              value={formData.years.toString()}
              onChange={(e) => handleInputChange('years', e.target.value)}
              isInvalid={!!errors.years}
              errorMessage={errors.years}
              min="1"
              max="100"
            />
            
            <Input
              type="number"
              label="Tasa de interés anual (%)"
              placeholder="7"
              value={formData.annualInterestRate.toString()}
              onChange={(e) => handleInputChange('annualInterestRate', e.target.value)}
              isInvalid={!!errors.annualInterestRate}
              errorMessage={errors.annualInterestRate}
              endContent={<span className="text-default-400 text-small">%</span>}
              min="0"
              max="50"
              step="0.1"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="number"
              label="Tasa de varianza (%)"
              placeholder="2"
              description="Se calculará ±varianza de la tasa de interés"
              value={formData.varianceRate.toString()}
              onChange={(e) => handleInputChange('varianceRate', e.target.value)}
              isInvalid={!!errors.varianceRate}
              errorMessage={errors.varianceRate}
              endContent={<span className="text-default-400 text-small">%</span>}
              min="0"
              max="20"
              step="0.1"
            />
            
            <Input
              type="number"
              label="IPC - Inflación (%)"
              placeholder="2"
              description="Tasa de inflación anual estimada"
              value={formData.inflationRate.toString()}
              onChange={(e) => handleInputChange('inflationRate', e.target.value)}
              isInvalid={!!errors.inflationRate}
              errorMessage={errors.inflationRate}
              endContent={<span className="text-default-400 text-small">%</span>}
              min="0"
              max="20"
              step="0.1"
            />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Select
              label="Capitalización"
              placeholder="Selecciona frecuencia"
              selectedKeys={new Set([formData.compoundingFrequency])}
              defaultSelectedKeys={new Set(['monthly'])}
              onSelectionChange={(selection) => {
                const selectedKey = Array.from(selection as Set<string>)[0] as CalculationInputs['compoundingFrequency'];
                console.log('Selected frequency:', selectedKey);
                console.log('Full selection:', selection);
                if (selectedKey) {
                  handleInputChange('compoundingFrequency', selectedKey);
                }
              }}
              variant="bordered"
            >
              {compoundingOptions.map((option) => (
                <SelectItem key={option.key}>
                  {option.label}
                </SelectItem>
              ))}
            </Select>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-small text-default-500">
              <strong>Escenarios a calcular (ajustados por inflación):</strong>
            </p>
{(() => {
              const upperNominal = formData.annualInterestRate + formData.varianceRate;
              const baseNominal = formData.annualInterestRate;
              const lowerNominal = formData.annualInterestRate - formData.varianceRate;
              
              const upperReal = (((1 + upperNominal / 100) / (1 + formData.inflationRate / 100)) - 1) * 100;
              const baseReal = (((1 + baseNominal / 100) / (1 + formData.inflationRate / 100)) - 1) * 100;
              const lowerReal = (((1 + lowerNominal / 100) / (1 + formData.inflationRate / 100)) - 1) * 100;
              
              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-small">
                  <div className="p-3 bg-success-50 rounded-small">
                    <span className="text-success-600 font-semibold">Optimista: </span>
                    <div>Nominal: {upperNominal.toFixed(1)}%</div>
                    <div className="text-success-800">
                      Real: {upperReal.toFixed(1)}%
                    </div>
                  </div>
                  <div className="p-3 bg-primary-50 rounded-small">
                    <span className="text-primary-600 font-semibold">Base: </span>
                    <div>Nominal: {baseNominal.toFixed(1)}%</div>
                    <div className="text-primary-800">
                      Real: {baseReal.toFixed(1)}%
                    </div>
                  </div>
                  <div className="p-3 bg-warning-50 rounded-small">
                    <span className="text-warning-600 font-semibold">Conservador: </span>
                    <div>Nominal: {lowerNominal.toFixed(1)}%</div>
                    <div className="text-warning-800">
                      Real: {lowerReal.toFixed(1)}%
                    </div>
                  </div>
                </div>
              );
            })()}
            <p className="text-xs text-default-400">
              <strong>Nota:</strong> La tasa real muestra el rendimiento ajustado por inflación del {formData.inflationRate}%
            </p>
          </div>

          <Button
            type="submit"
            color="primary"
            size="lg"
            className="w-full"
            isLoading={isLoading}
          >
            {isLoading ? 'Calculando...' : 'Calcular Interés Compuesto'}
          </Button>
        </form>
      </CardBody>
    </Card>
  );
}
