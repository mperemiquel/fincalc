"use client";

import { useMemo, useState } from "react";
import { Calculator, CircleEuro, Percent, CalendarRange } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const currencyFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});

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

export function MortgageCalculator() {
  const [propertyPrice, setPropertyPrice] = useState("250000");
  const [deposit, setDeposit] = useState("50000");
  const [interestRate, setInterestRate] = useState("3.5");
  const [termYears, setTermYears] = useState("30");

  const propertyPriceValue = parseAmount(propertyPrice);
  const depositValue = parseAmount(deposit);
  const interestRateValue = parseAmount(interestRate);
  const termYearsValue = parseAmount(termYears);

  const depositTooHigh =
    propertyPriceValue > 0 && depositValue > propertyPriceValue;
  const invalidTerm = termYearsValue <= 0;
  const invalidPrice = propertyPriceValue <= 0;
  const invalidRate = interestRateValue < 0;

  const results = useMemo(() => {
    const safePrice = Math.max(0, propertyPriceValue);
    const safeDeposit = clamp(depositValue, 0, safePrice);
    const principal = Math.max(0, safePrice - safeDeposit);
    const monthlyRate = Math.max(0, interestRateValue) / 100 / 12;
    const totalMonths = Math.round(clamp(termYearsValue, 0, 40) * 12);

    if (principal === 0 || totalMonths === 0) {
      return {
        loanAmount: principal,
        monthlyPayment: 0,
        totalRepaid: 0,
        totalInterest: 0,
        totalMonths,
      };
    }

    const monthlyPayment =
      monthlyRate === 0
        ? principal / totalMonths
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
          (Math.pow(1 + monthlyRate, totalMonths) - 1);

    const totalRepaid = monthlyPayment * totalMonths;
    const totalInterest = totalRepaid - principal;

    return {
      loanAmount: principal,
      monthlyPayment,
      totalRepaid,
      totalInterest,
      totalMonths,
    };
  }, [propertyPriceValue, depositValue, interestRateValue, termYearsValue]);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <Calculator className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <CardTitle className="text-xl">Tus datos</CardTitle>
              <CardDescription>
                Ajusta los valores para ver tu cuota estimada.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field data-invalid={invalidPrice || undefined}>
              <FieldLabel htmlFor="property-price">Precio de la vivienda</FieldLabel>
              <div className="relative">
                <CircleEuro
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="property-price"
                  name="propertyPrice"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="1000"
                  value={propertyPrice}
                  onChange={(event) => setPropertyPrice(event.target.value)}
                  placeholder="250000"
                  className="pl-9"
                  aria-invalid={invalidPrice}
                />
              </div>
              <FieldDescription>
                El precio total de compra de la vivienda.
              </FieldDescription>
            </Field>

            <Field data-invalid={depositTooHigh || undefined}>
              <FieldLabel htmlFor="deposit">Entrada</FieldLabel>
              <div className="relative">
                <CircleEuro
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="deposit"
                  name="deposit"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="1000"
                  value={deposit}
                  onChange={(event) => setDeposit(event.target.value)}
                  placeholder="50000"
                  className="pl-9"
                  aria-invalid={depositTooHigh}
                />
              </div>
              <FieldDescription>
                {depositTooHigh
                  ? "La entrada no puede ser mayor que el precio de la vivienda."
                  : "La cantidad que aportas al inicio. El resto será el préstamo."}
              </FieldDescription>
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field data-invalid={invalidRate || undefined}>
                <FieldLabel htmlFor="interest-rate">Tipo de interés (TIN anual)</FieldLabel>
                <div className="relative">
                  <Percent
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="interest-rate"
                    name="interestRate"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="0.1"
                    value={interestRate}
                    onChange={(event) => setInterestRate(event.target.value)}
                    placeholder="3.5"
                    className="pl-9"
                    aria-invalid={invalidRate}
                  />
                </div>
                <FieldDescription>Interés anual estimado.</FieldDescription>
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
                    placeholder="30"
                    className="pl-9"
                    aria-invalid={invalidTerm}
                  />
                </div>
                <FieldDescription>Años para devolver el préstamo (1-40).</FieldDescription>
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card className="border-emerald-200/70 bg-emerald-50/30 dark:border-emerald-500/20 dark:bg-emerald-500/5">
        <CardHeader>
          <CardTitle className="text-xl">Tu estimación</CardTitle>
          <CardDescription>
            Cálculo orientativo basado en un sistema de amortización francés (cuota fija).
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="rounded-xl border border-emerald-200/80 bg-background/80 p-5 dark:border-emerald-500/20">
            <p className="text-sm font-medium text-muted-foreground">Cuota mensual estimada</p>
            <p className="mt-2 text-4xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
              {formatCurrency(results.monthlyPayment)}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Para un préstamo de {formatCurrency(results.loanAmount)} durante {results.totalMonths} meses.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-muted-foreground">Importe del préstamo</span>
              <span className="font-medium tabular-nums">{formatCurrency(results.loanAmount)}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-muted-foreground">Interés total</span>
              <span className="font-medium tabular-nums">{formatCurrency(results.totalInterest)}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-muted-foreground">Total a pagar</span>
              <span className="font-medium tabular-nums">{formatCurrency(results.totalRepaid)}</span>
            </div>
          </div>

          <p className="text-xs leading-6 text-muted-foreground">
            Esta estimación no incluye impuestos, seguros, comisiones ni productos vinculados. El resultado es orientativo.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
