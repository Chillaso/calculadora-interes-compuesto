# Calculadora de Interés Compuesto

Una calculadora web moderna y responsiva para planificar inversiones a largo plazo con diferentes escenarios de tasas de interés.

## Características

- **Cálculos precisos**: Soporta diferentes frecuencias de capitalización (diaria, mensual, trimestral, semestral, anual)
- **Múltiples escenarios**: Calcula automáticamente escenarios optimista, base y conservador basados en la varianza de tasas
- **Visualización avanzada**: Gráficas interactivas con Recharts (líneas, áreas, barras)
- **Interfaz moderna**: Construida con HeroUI y Tailwind CSS
- **Responsive**: Adaptada para todos los dispositivos
- **Resultados detallados**: Tablas año por año con balance, contribuciones e intereses

## Stack Tecnológico

- **Framework**: Astro 4.x
- **Frontend**: React 18 + TypeScript
- **UI Components**: HeroUI (NextUI)
- **Estilos**: Tailwind CSS
- **Gráficas**: Recharts
- **Responsive**: Diseño móvil-primero

## Instalación

1. Asegúrate de tener Node.js instalado (versión 18 o superior)
2. Instala las dependencias:

```bash
npm install
# o
yarn install
# o
pnpm install
```

## Desarrollo

Ejecuta el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:4321`

## Build

Para construir la versión de producción:

```bash
npm run build
```

## Uso

1. **Cantidad inicial**: Monto inicial de la inversión
2. **Aportación mensual**: Cantidad que se añade mensualmente (puede ser 0)
3. **Tiempo de ahorro**: Número de años para la proyección
4. **Tasa de interés**: Tasa de interés anual esperada (%)
5. **Tasa de varianza**: Variación para crear escenarios optimista y conservador (%)
6. **Capitalización**: Frecuencia de aplicación del interés compuesto

## Funcionalidades

### Cálculos
- Interés compuesto con diferentes frecuencias de capitalización
- Aportaciones mensuales regulares
- Tres escenarios automáticos: optimista, base y conservador

### Visualización
- **Tablas detalladas**: Resultados año por año para cada escenario
- **Gráficas interactivas**: Múltiples tipos de visualización
- **Comparación de escenarios**: Visualización simultánea de todos los escenarios

### Responsive Design
- Optimizado para móviles, tablets y desktop
- Interfaz adaptativa con HeroUI
- Experiencia de usuario fluida en todos los dispositivos

## Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── CompoundInterestForm.tsx
│   ├── ResultsTable.tsx
│   └── ResultsChart.tsx
├── layouts/            # Layouts de Astro
│   └── Layout.astro
├── pages/              # Páginas de Astro
│   └── index.astro
├── styles/             # Estilos globales
│   └── global.css
└── utils/              # Utilidades
    └── calculations.ts
```

## Licencia

MIT License - consulta el archivo LICENSE para más detalles.

## Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue primero para discutir los cambios propuestos.
