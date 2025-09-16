import {
  Card,
  CardBody,
  CardHeader,
  Switch,
  Tab,
  Tabs
} from '@heroui/react';
import * as React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import type { CalculationResults } from '../utils/calculations';
import { formatCurrency } from '../utils/calculations';

interface ResultsChartProps {
  results: CalculationResults;
  baseRate: number;
  varianceRate: number;
  inflationRate: number;
}

export default function ResultsChart({ results, baseRate, varianceRate, inflationRate }: ResultsChartProps) {
  const [showContributions, setShowContributions] = React.useState(true);
  const [chartType, setChartType] = React.useState<'line' | 'area' | 'bar'>('line');

  // Función para formatear números del eje Y
  const formatYAxisValue = (value: number): string => {
    if (value >= 1000000) {
      const millions = value / 1000000;
      return millions % 1 === 0 ? `${millions}M` : `${millions.toFixed(1)}M`;
    } else if (value >= 1000) {
      const thousands = value / 1000;
      return thousands % 1 === 0 ? `${thousands}K` : `${thousands.toFixed(1)}K`;
    } else {
      return value.toString();
    }
  };

  // Calcular tasas reales ajustadas por inflación
  const upperNominal = baseRate + varianceRate;
  const lowerNominal = baseRate - varianceRate;
  
  const upperReal = (((1 + upperNominal / 100) / (1 + inflationRate / 100)) - 1) * 100;
  const baseReal = (((1 + baseRate / 100) / (1 + inflationRate / 100)) - 1) * 100;
  const lowerReal = (((1 + lowerNominal / 100) / (1 + inflationRate / 100)) - 1) * 100;

  // Combinar todos los datos para las gráficas
  const chartData = results.baseRate.map((base, index) => ({
    year: base.year,
    [`Optimista (${upperNominal.toFixed(1)}% → ${upperReal.toFixed(1)}% real)`]: results.upperRate[index]?.balance || 0,
    [`Base (${baseRate.toFixed(1)}% → ${baseReal.toFixed(1)}% real)`]: base.balance,
    [`Conservador (${lowerNominal.toFixed(1)}% → ${lowerReal.toFixed(1)}% real)`]: results.lowerRate[index]?.balance || 0,
    [`Contrib. Optimista`]: results.upperRate[index]?.totalContributions || 0,
    [`Contrib. Base`]: base.totalContributions,
    [`Contrib. Conservador`]: results.lowerRate[index]?.totalContributions || 0,
  }));

  const interestData = results.baseRate.map((base, index) => ({
    year: base.year,
    [`Optimista (${upperNominal.toFixed(1)}% → ${upperReal.toFixed(1)}% real)`]: results.upperRate[index]?.interestEarned || 0,
    [`Base (${baseRate.toFixed(1)}% → ${baseReal.toFixed(1)}% real)`]: base.interestEarned,
    [`Conservador (${lowerNominal.toFixed(1)}% → ${lowerReal.toFixed(1)}% real)`]: results.lowerRate[index]?.interestEarned || 0,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-default-200 rounded-lg shadow-lg">
          <p className="font-semibold">{`Año ${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {`${entry.name}: ${formatCurrency(entry.value)}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const colors = {
    optimista: '#17c964',
    base: '#006fee',
    conservador: '#f5a524',
    contributions: '#9d9d9d'
  };

  const renderBalanceChart = () => {
    const commonProps = {
      data: chartData,
      margin: { top: 20, right: 30, left: 20, bottom: 5 }
    };

    switch (chartType) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="year" />
            <YAxis tickFormatter={formatYAxisValue} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line 
              type="monotone" 
              dataKey={`Optimista (${upperNominal.toFixed(1)}% → ${upperReal.toFixed(1)}% real)`}
              stroke={colors.optimista}
              strokeWidth={3}
              dot={{ fill: colors.optimista, strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey={`Base (${baseRate.toFixed(1)}% → ${baseReal.toFixed(1)}% real)`}
              stroke={colors.base}
              strokeWidth={3}
              dot={{ fill: colors.base, strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey={`Conservador (${lowerNominal.toFixed(1)}% → ${lowerReal.toFixed(1)}% real)`}
              stroke={colors.conservador}
              strokeWidth={3}
              dot={{ fill: colors.conservador, strokeWidth: 2, r: 4 }}
            />
            {showContributions && (
              <>
                <Line 
                  type="monotone" 
                  dataKey="Contrib. Base"
                  stroke={colors.contributions}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </>
            )}
          </LineChart>
        );
      
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="year" />
            <YAxis tickFormatter={formatYAxisValue} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area 
              type="monotone" 
              dataKey={`Conservador (${lowerNominal.toFixed(1)}% → ${lowerReal.toFixed(1)}% real)`}
              stackId="1"
              stroke={colors.conservador}
              fill={colors.conservador}
              fillOpacity={0.6}
            />
            <Area 
              type="monotone" 
              dataKey={`Base (${baseRate.toFixed(1)}% → ${baseReal.toFixed(1)}% real)`}
              stackId="2"
              stroke={colors.base}
              fill={colors.base}
              fillOpacity={0.6}
            />
            <Area 
              type="monotone" 
              dataKey={`Optimista (${upperNominal.toFixed(1)}% → ${upperReal.toFixed(1)}% real)`}
              stackId="3"
              stroke={colors.optimista}
              fill={colors.optimista}
              fillOpacity={0.6}
            />
          </AreaChart>
        );
      
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="year" />
            <YAxis tickFormatter={formatYAxisValue} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar 
              dataKey={`Conservador (${lowerNominal.toFixed(1)}% → ${lowerReal.toFixed(1)}% real)`}
              fill={colors.conservador}
              opacity={0.8}
            />
            <Bar 
              dataKey={`Base (${baseRate.toFixed(1)}% → ${baseReal.toFixed(1)}% real)`}
              fill={colors.base}
              opacity={0.8}
            />
            <Bar 
              dataKey={`Optimista (${upperNominal.toFixed(1)}% → ${upperReal.toFixed(1)}% real)`}
              fill={colors.optimista}
              opacity={0.8}
            />
          </BarChart>
        );
    }
  };

  const renderInterestChart = () => (
    <AreaChart
      data={interestData}
      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
    >
      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
      <XAxis dataKey="year" />
      <YAxis tickFormatter={formatYAxisValue} />
      <Tooltip content={<CustomTooltip />} />
      <Legend />
      <Area 
        type="monotone" 
        dataKey={`Conservador (${lowerNominal.toFixed(1)}% → ${lowerReal.toFixed(1)}% real)`}
        stackId="1"
        stroke={colors.conservador}
        fill={colors.conservador}
        fillOpacity={0.6}
      />
      <Area 
        type="monotone" 
        dataKey={`Base (${baseRate.toFixed(1)}% → ${baseReal.toFixed(1)}% real)`}
        stackId="1"
        stroke={colors.base}
        fill={colors.base}
        fillOpacity={0.6}
      />
      <Area 
        type="monotone" 
        dataKey={`Optimista (${upperNominal.toFixed(1)}% → ${upperReal.toFixed(1)}% real)`}
        stackId="1"
        stroke={colors.optimista}
        fill={colors.optimista}
        fillOpacity={0.6}
      />
    </AreaChart>
  );

  return (
    <Card className="w-full">
      <CardHeader className="flex gap-3">
        <div className="flex flex-col flex-grow">
          <p className="text-xl font-bold">Gráficas de Proyección</p>
          <p className="text-small text-default-500">
            Visualización del crecimiento ajustado por inflación ({inflationRate}%)
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <Switch 
            size="sm"
            isSelected={showContributions}
            onValueChange={setShowContributions}
          >
            Mostrar contribuciones
          </Switch>
        </div>
      </CardHeader>
      <CardBody>
        <Tabs 
          aria-label="Gráficas de resultados" 
          className="w-full"
          selectedKey={chartType}
          onSelectionChange={(key) => setChartType(key as 'line' | 'area' | 'bar')}
        >
          <Tab key="line" title="Líneas">
            <div className="h-96 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                {renderBalanceChart()}
              </ResponsiveContainer>
            </div>
          </Tab>
          
          <Tab key="area" title="Área">
            <div className="h-96 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                {renderBalanceChart()}
              </ResponsiveContainer>
            </div>
          </Tab>
          
          <Tab key="bar" title="Barras">
            <div className="h-96 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                {renderBalanceChart()}
              </ResponsiveContainer>
            </div>
          </Tab>
          
          <Tab key="interest" title="Solo Intereses">
            <div className="h-96 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                {renderInterestChart()}
              </ResponsiveContainer>
            </div>
          </Tab>
        </Tabs>
      </CardBody>
    </Card>
  );
}
