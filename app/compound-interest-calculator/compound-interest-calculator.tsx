"use client";

import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  CalendarRange,
  ChartNoAxesCombined,
  CircleEuro,
  Percent,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const currencyFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});

const compactCurrencyFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  notation: "compact",
  maximumFractionDigits: 1,
});

const chartConfig = {
  balance: {
    label: "Valor del ahorro",
    theme: {
      light: "var(--color-emerald-600)",
      dark: "var(--color-emerald-400)",
    },
  },
  contributed: {
    label: "Total aportado",
    theme: {
      light: "var(--color-violet-600)",
      dark: "var(--color-violet-400)",
    },
  },
} satisfies ChartConfig;

type YearProjection = {
  year: number;
  contributed: number;
  interest: number;
  balance: number;
};

function parseAmount(value: string): number {
  const normalized = value.replace(/\s/g, "").replace(",", ".");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function formatCurrency(value: number): string {
  return currencyFormatter.format(Number.isFinite(value) ? value : 0);
}

function formatCompactCurrency(value: number): string {
  return compactCurrencyFormatter.format(Number.isFinite(value) ? value : 0);
}

function formatYearLabel(year: number): string {
  return year === 0 ? "Inicio" : `Año ${year}`;
}

function buildProjection(
  initialAmount: number,
  monthlyContribution: number,
  annualReturn: number,
  termYears: number,
): YearProjection[] {
  const startingAmount = Math.max(0, initialAmount);
  const contribution = Math.max(0, monthlyContribution);
  const monthlyRate = Math.max(0, annualReturn) / 100 / 12;
  const years = Math.round(clamp(termYears, 0, 40));

  let balance = startingAmount;
  const projection: YearProjection[] = [
    {
      year: 0,
      contributed: startingAmount,
      interest: 0,
      balance: startingAmount,
    },
  ];

  for (let year = 1; year <= years; year += 1) {
    for (let month = 0; month < 12; month += 1) {
      balance = balance * (1 + monthlyRate) + contribution;
    }

    const contributed = startingAmount + contribution * year * 12;

    projection.push({
      year,
      contributed,
      interest: Math.max(0, balance - contributed),
      balance,
    });
  }

  return projection;
}

export function CompoundInterestCalculator() {
  const [initialAmount, setInitialAmount] = useState("10000");
  const [monthlyContribution, setMonthlyContribution] = useState("300");
  const [annualReturn, setAnnualReturn] = useState("5");
  const [termYears, setTermYears] = useState("20");

  const initialAmountValue = parseAmount(initialAmount);
  const monthlyContributionValue = parseAmount(monthlyContribution);
  const annualReturnValue = parseAmount(annualReturn);
  const termYearsValue = parseAmount(termYears);

  const invalidInitialAmount = initialAmountValue < 0;
  const invalidMonthlyContribution = monthlyContributionValue < 0;
  const invalidAnnualReturn = annualReturnValue < 0;
  const invalidTerm = termYearsValue <= 0 || termYearsValue > 40;

  const projection = useMemo(
    () =>
      buildProjection(
        initialAmountValue,
        monthlyContributionValue,
        annualReturnValue,
        termYearsValue,
      ),
    [
      initialAmountValue,
      monthlyContributionValue,
      annualReturnValue,
      termYearsValue,
    ],
  );

  const finalProjection = projection[projection.length - 1];
  const chartData = projection.map((item) => ({
    year: formatYearLabel(item.year),
    balance: Math.round(item.balance * 100) / 100,
    contributed: Math.round(item.contributed * 100) / 100,
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                <ChartNoAxesCombined className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <CardTitle className="text-xl">Tus datos</CardTitle>
                <CardDescription>
                  Ajusta los valores para ver cómo evoluciona tu ahorro.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field data-invalid={invalidInitialAmount || undefined}>
                <FieldLabel htmlFor="initial-amount">
                  Capital inicial
                </FieldLabel>
                <div className="relative">
                  <CircleEuro
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="initial-amount"
                    name="initialAmount"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="1000"
                    value={initialAmount}
                    onChange={(event) => setInitialAmount(event.target.value)}
                    placeholder="10000"
                    className="pl-9"
                    aria-invalid={invalidInitialAmount}
                  />
                </div>
                <FieldDescription>
                  {invalidInitialAmount
                    ? "El capital inicial no puede ser negativo."
                    : "La cantidad con la que empiezas a invertir o ahorrar."}
                </FieldDescription>
              </Field>

              <Field data-invalid={invalidMonthlyContribution || undefined}>
                <FieldLabel htmlFor="monthly-contribution">
                  Aportación mensual
                </FieldLabel>
                <div className="relative">
                  <CircleEuro
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="monthly-contribution"
                    name="monthlyContribution"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="50"
                    value={monthlyContribution}
                    onChange={(event) =>
                      setMonthlyContribution(event.target.value)
                    }
                    placeholder="300"
                    className="pl-9"
                    aria-invalid={invalidMonthlyContribution}
                  />
                </div>
                <FieldDescription>
                  {invalidMonthlyContribution
                    ? "La aportación mensual no puede ser negativa."
                    : "Cantidad que añades al final de cada mes."}
                </FieldDescription>
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field data-invalid={invalidAnnualReturn || undefined}>
                  <FieldLabel htmlFor="annual-return">
                    Rentabilidad anual
                  </FieldLabel>
                  <div className="relative">
                    <Percent
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="annual-return"
                      name="annualReturn"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="0.1"
                      value={annualReturn}
                      onChange={(event) => setAnnualReturn(event.target.value)}
                      placeholder="5"
                      className="pl-9"
                      aria-invalid={invalidAnnualReturn}
                    />
                  </div>
                  <FieldDescription>
                    {invalidAnnualReturn
                      ? "La rentabilidad no puede ser negativa."
                      : "Rentabilidad anual estimada."}
                  </FieldDescription>
                </Field>

                <Field data-invalid={invalidTerm || undefined}>
                  <FieldLabel htmlFor="term-years">Plazo</FieldLabel>
                  <div className="relative">
                    <CalendarRange
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      id="term-years"
                      name="termYears"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={40}
                      step="1"
                      value={termYears}
                      onChange={(event) => setTermYears(event.target.value)}
                      placeholder="20"
                      className="pl-9"
                      aria-invalid={invalidTerm}
                    />
                  </div>
                  <FieldDescription>
                    {invalidTerm
                      ? "Introduce un plazo entre 1 y 40 años."
                      : "Años durante los que mantendrás la inversión (1-40)."}
                  </FieldDescription>
                </Field>
              </div>
            </FieldGroup>
          </CardContent>
        </Card>

        <Card className="border-emerald-200/70 bg-emerald-50/30 dark:border-emerald-500/20 dark:bg-emerald-500/5">
          <CardHeader>
            <CardTitle className="text-xl">Tu estimación</CardTitle>
            <CardDescription>
              Capitalización mensual con aportaciones al final de cada mes.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="rounded-xl border border-emerald-200/80 bg-background/80 p-5 dark:border-emerald-500/20">
              <p className="text-sm font-medium text-muted-foreground">
                Capital final estimado
              </p>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
                {formatCurrency(finalProjection.balance)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Tras {finalProjection.year} años con una rentabilidad del{" "}
                {annualReturnValue.toLocaleString("es-ES")}%.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-muted-foreground">Total aportado</span>
                <span className="font-medium tabular-nums">
                  {formatCurrency(finalProjection.contributed)}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-muted-foreground">Intereses ganados</span>
                <span className="font-medium tabular-nums">
                  {formatCurrency(finalProjection.interest)}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-muted-foreground">Año final</span>
                <span className="font-medium tabular-nums">
                  {formatYearLabel(finalProjection.year)}
                </span>
              </div>
            </div>

            <p className="text-xs leading-6 text-muted-foreground">
              Estimación orientativa. No incluye impuestos, comisiones ni
              inflación. La rentabilidad real puede variar.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <ChartNoAxesCombined className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <CardTitle className="text-xl">Evolución de tu ahorro</CardTitle>
              <CardDescription>
                Compara el valor acumulado con el dinero que has aportado.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={chartConfig}
            className="h-[300px] w-full"
            aria-label="Gráfico de evolución del ahorro año a año"
          >
            <AreaChart
              accessibilityLayer
              data={chartData}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="year"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={24}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={72}
                tickFormatter={(value) => formatCompactCurrency(Number(value))}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    indicator="line"
                    formatter={(value) => formatCurrency(Number(value))}
                  />
                }
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Area
                dataKey="contributed"
                type="monotone"
                stroke="var(--color-contributed)"
                fill="var(--color-contributed)"
                fillOpacity={0.08}
                strokeWidth={2}
                strokeDasharray="5 4"
                dot={false}
              />
              <Area
                dataKey="balance"
                type="monotone"
                stroke="var(--color-balance)"
                fill="var(--color-balance)"
                fillOpacity={0.22}
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Desglose año a año</CardTitle>
          <CardDescription>
            Intereses acumulados y valor final en cada momento del plazo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-24">Año</TableHead>
                <TableHead className="text-right">Aportado</TableHead>
                <TableHead className="text-right">Intereses</TableHead>
                <TableHead className="text-right">Valor final</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projection.map((item) => (
                <TableRow key={item.year}>
                  <TableCell className="font-medium tabular-nums">
                    {formatYearLabel(item.year)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCurrency(item.contributed)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCurrency(item.interest)}
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">
                    {formatCurrency(item.balance)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell>Final</TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCurrency(finalProjection.contributed)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCurrency(finalProjection.interest)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCurrency(finalProjection.balance)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
