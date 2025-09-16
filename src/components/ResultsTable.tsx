import {
  Card,
  CardBody,
  CardHeader,
  Chip,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Tabs
} from '@heroui/react';
import type { CalculationResults } from '../utils/calculations';
import { formatCurrency } from '../utils/calculations';

interface ResultsTableProps {
  results: CalculationResults;
  baseRate: number;
  varianceRate: number;
  inflationRate: number;
}

export default function ResultsTable({ results, baseRate, varianceRate, inflationRate }: ResultsTableProps) {
  // Calcular tasas reales ajustadas por inflación
  const upperNominal = baseRate + varianceRate;
  const lowerNominal = baseRate - varianceRate;
  
  const upperReal = (((1 + upperNominal / 100) / (1 + inflationRate / 100)) - 1) * 100;
  const baseReal = (((1 + baseRate / 100) / (1 + inflationRate / 100)) - 1) * 100;
  const lowerReal = (((1 + lowerNominal / 100) / (1 + inflationRate / 100)) - 1) * 100;

  const scenarios = [
    {
      key: 'upperRate',
      label: `Optimista (${upperNominal.toFixed(1)}% → ${upperReal.toFixed(1)}% real)`,
      data: results.upperRate,
      color: 'success' as const
    },
    {
      key: 'baseRate',
      label: `Base (${baseRate.toFixed(1)}% → ${baseReal.toFixed(1)}% real)`,
      data: results.baseRate,
      color: 'primary' as const
    },
    {
      key: 'lowerRate',
      label: `Conservador (${lowerNominal.toFixed(1)}% → ${lowerReal.toFixed(1)}% real)`,
      data: results.lowerRate,
      color: 'warning' as const
    }
  ];

  const renderTable = (data: typeof results.baseRate, color: 'success' | 'primary' | 'warning') => (
    <Table aria-label="Tabla de resultados de interés compuesto" className="mt-4">
      <TableHeader>
        <TableColumn>AÑO</TableColumn>
        <TableColumn>BALANCE FINAL</TableColumn>
        <TableColumn>CONTRIBUCIONES TOTALES</TableColumn>
        <TableColumn>INTERESES GANADOS</TableColumn>
        <TableColumn>% GANANCIA</TableColumn>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.year}>
            <TableCell>
              <Chip color={color} variant="flat">
                Año {row.year}
              </Chip>
            </TableCell>
            <TableCell>
              <span className="font-bold text-lg">
                {formatCurrency(row.balance)}
              </span>
            </TableCell>
            <TableCell>
              {formatCurrency(row.totalContributions)}
            </TableCell>
            <TableCell>
              <span className={`font-semibold ${
                color === 'success' ? 'text-success-600' :
                color === 'primary' ? 'text-primary-600' :
                'text-warning-600'
              }`}>
                {formatCurrency(row.interestEarned)}
              </span>
            </TableCell>
            <TableCell>
              <Chip 
                color={color} 
                variant="dot"
                className="font-semibold"
              >
                {((row.interestEarned / row.totalContributions) * 100).toFixed(1)}%
              </Chip>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <Card className="w-full">
      <CardHeader className="flex gap-3">
        <div className="flex flex-col">
          <p className="text-xl font-bold">Resultados por Escenario</p>
          <p className="text-small text-default-500">
            Proyección año a año ajustada por inflación ({inflationRate}%)
          </p>
        </div>
      </CardHeader>
      <CardBody>
        <Tabs aria-label="Escenarios de cálculo" className="w-full">
          {scenarios.map((scenario) => (
            <Tab 
              key={scenario.key} 
              title={
                <div className="flex items-center space-x-2">
                  <span>{scenario.label}</span>
                </div>
              }
            >
              <div className="py-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Card className="p-4">
                    <div className="text-center">
                      <p className="text-small text-default-500">Balance Final</p>
                      <p className={`text-2xl font-bold ${
                        scenario.color === 'success' ? 'text-success-600' :
                        scenario.color === 'primary' ? 'text-primary-600' :
                        'text-warning-600'
                      }`}>
                        {formatCurrency(scenario.data[scenario.data.length - 1]?.balance || 0)}
                      </p>
                    </div>
                  </Card>
                  
                  <Card className="p-4">
                    <div className="text-center">
                      <p className="text-small text-default-500">Total Contribuido</p>
                      <p className="text-2xl font-bold text-default-700">
                        {formatCurrency(scenario.data[scenario.data.length - 1]?.totalContributions || 0)}
                      </p>
                    </div>
                  </Card>
                  
                  <Card className="p-4">
                    <div className="text-center">
                      <p className="text-small text-default-500">Intereses Ganados</p>
                      <p className={`text-2xl font-bold ${
                        scenario.color === 'success' ? 'text-success-600' :
                        scenario.color === 'primary' ? 'text-primary-600' :
                        'text-warning-600'
                      }`}>
                        {formatCurrency(scenario.data[scenario.data.length - 1]?.interestEarned || 0)}
                      </p>
                    </div>
                  </Card>
                </div>
                
                {renderTable(scenario.data, scenario.color)}
              </div>
            </Tab>
          ))}
        </Tabs>
      </CardBody>
    </Card>
  );
}
