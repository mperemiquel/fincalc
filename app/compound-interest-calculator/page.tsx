import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BarChart3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { CompoundInterestCalculator } from "./compound-interest-calculator";

export const metadata: Metadata = {
  title: "Calculadora de interés compuesto | FinCalc",
  description:
    "Proyecta tu ahorro con interés compuesto: introduce tu capital, tus aportaciones mensuales y la rentabilidad para ver el resultado año a año.",
};

export default function CompoundInterestCalculatorPage() {
  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="border-b border-border/80 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label="FinCalc inicio"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <BarChart3 className="size-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              FinCalc
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              nativeButton={false}
              render={<Link href="/" />}
            >
              <ArrowLeft data-icon="inline-start" aria-hidden="true" />
              Volver al inicio
            </Button>
            <ModeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="border-b border-border bg-muted/20">
          <div className="mx-auto max-w-6xl px-6 py-14 sm:py-18">
            <Badge
              variant="outline"
              className="gap-2 px-3 py-1 text-muted-foreground"
            >
              <span
                className="size-1.5 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              Calculadora de interés compuesto
            </Badge>
            <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Descubre cómo crece tu ahorro
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground">
              Introduce tu capital inicial, tus aportaciones mensuales y la
              rentabilidad estimada para ver cuánto podrías acumular y cómo se
              reparte el interés compuesto año a año.
            </p>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-6">
            <CompoundInterestCalculator />
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6">
          <p className="text-sm text-muted-foreground">
            FinCalc · Herramientas financieras claras y sencillas.
          </p>
          <p className="text-sm text-muted-foreground">
            Estimación orientativa.
          </p>
        </div>
      </footer>
    </div>
  );
}
