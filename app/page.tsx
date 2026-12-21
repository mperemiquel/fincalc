import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, BarChart3, Check, House, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "FinCalc — Conoce los números antes de decidir",
  description:
    "FinCalc es un conjunto de calculadoras financieras gratuitas. Calcula la cuota de tu hipoteca o descubre cómo crece tu ahorro con el interés compuesto: respuestas claras, sin hojas de cálculo.",
};

type Calculator = {
  category: string;
  title: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
  iconClass: string;
  checkClass: string;
  href?: string;
  status: "available" | "coming-soon";
};

const calculators: Calculator[] = [
  {
    category: "Comprar una vivienda",
    title: "Calculadora de cuota hipotecaria",
    description:
      "Convierte el precio de la vivienda, la entrada y el tipo de interés en una cuota mensual clara, y consulta el interés total que pagarías durante la vida del préstamo.",
    highlights: [
      "Calcula la cuota mensual",
      "Consulta el interés total del préstamo",
      "Compara el impacto de una entrada mayor",
    ],
    icon: House,
    iconClass:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    checkClass: "text-emerald-600 dark:text-emerald-400",
    href: "/mortgage-repayments-calculator",
    status: "available",
  },
  {
    category: "Hacer crecer tus ahorros",
    title: "Calculadora de interés compuesto",
    description:
      "Descubre cuánto podrían valer tus aportaciones periódicas y una rentabilidad constante con el tiempo, con una visión clara de cómo se acumula el interés compuesto.",
    highlights: [
      "Proyecta tu saldo en cualquier plazo",
      "Compara intereses ganados y dinero aportado",
      "Prueba distintas aportaciones y tipos",
    ],
    icon: TrendingUp,
    iconClass:
      "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
    checkClass: "text-violet-600 dark:text-violet-400",
    href: "/compound-interest-calculator",
    status: "available",
  },
];

const steps = [
  {
    number: "01",
    title: "Elige una herramienta",
    description:
      "Selecciona la calculadora que mejor encaje con tu objetivo: comprar una vivienda o hacer crecer tus ahorros.",
  },
  {
    number: "02",
    title: "Introduce tus datos",
    description:
      "Añade unos pocos datos como el importe, el tipo y el plazo. Sin cuentas ni hojas de cálculo.",
  },
  {
    number: "03",
    title: "Obtén una visión clara",
    description:
      "Recibe un desglose sencillo para comparar opciones y revisarlo cuando cambien tus planes.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a
            href="#top"
            className="flex items-center gap-2.5"
            aria-label="Inicio de FinCalc"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <BarChart3 className="size-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              FinCalc
            </span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="flex items-center gap-2 sm:gap-3"
          >
            <Button
              variant="ghost"
              nativeButton={false}
              render={<a href="#calculators" />}
              className="hidden sm:inline-flex"
            >
              Calculadoras
            </Button>
            <Button
              variant="ghost"
              nativeButton={false}
              render={<a href="#how-it-works" />}
              className="hidden sm:inline-flex"
            >
              Cómo funciona
            </Button>
            <Button
              nativeButton={false}
              render={<a href="#calculators" />}
              className="rounded-full"
            >
              Ver herramientas
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Button>
            <ModeToggle />
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-6 py-20 text-center sm:py-28">
            <Badge
              variant="outline"
              className="mx-auto gap-2 px-3 py-1 text-muted-foreground"
            >
              <span
                className="size-1.5 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              Las calculadoras ya están disponibles
            </Badge>

            <h1 className="mx-auto mt-7 max-w-4xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              Conoce los números{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                antes de decidir.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground">
              FinCalc es un conjunto sencillo de calculadoras financieras.
              Calcula la cuota de tu hipoteca o descubre cómo crece tu ahorro
              con el interés compuesto: respuestas claras, sin hojas de cálculo.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                nativeButton={false}
                render={<Link href="/mortgage-repayments-calculator" />}
                size="lg"
                className="w-full rounded-full bg-emerald-600 px-6 text-white hover:bg-emerald-700 sm:w-auto"
              >
                Calcular mi hipoteca
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                render={<a href="#how-it-works" />}
                size="lg"
                className="w-full rounded-full px-6 sm:w-auto"
              >
                Ver cómo funciona
              </Button>
            </div>

            <div className="mx-auto mt-16 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
              {[
                { value: "2", label: "Calculadoras financieras" },
                { value: "0", label: "Registros necesarios" },
                { value: "100%", label: "Gratis" },
              ].map((stat) => (
                <Card key={stat.label} size="sm">
                  <CardContent className="py-1">
                    <p className="text-2xl font-semibold tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="calculators" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Qué incluye
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Dos herramientas para las grandes decisiones financieras
              </h2>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Cada calculadora está diseñada para darte una respuesta clara en
                segundos, con el detalle suficiente cuando quieras profundizar.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {calculators.map((calculator) => {
                const Icon = calculator.icon;
                return (
                  <Card
                    key={calculator.title}
                    className="h-full transition-shadow hover:shadow-lg"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className={`flex size-12 items-center justify-center rounded-xl ${calculator.iconClass}`}
                        >
                          <Icon className="size-6" aria-hidden="true" />
                        </span>
                        <Badge
                          variant="outline"
                          className={
                            calculator.status === "available"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400"
                              : "text-muted-foreground"
                          }
                        >
                          {calculator.status === "available"
                            ? "Disponible"
                            : "Próximamente"}
                        </Badge>
                      </div>
                      <p className="pt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        {calculator.category}
                      </p>
                      <CardTitle className="text-xl">
                        {calculator.title}
                      </CardTitle>
                      <CardDescription className="text-sm leading-7">
                        {calculator.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col">
                      <ul className="space-y-3 border-t border-border pt-5">
                        {calculator.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex gap-2.5 text-sm text-foreground/85"
                          >
                            <Check
                              className={`mt-0.5 size-4 shrink-0 ${calculator.checkClass}`}
                              aria-hidden="true"
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                      {calculator.href ? (
                        <div className="mt-6 pt-2">
                          <Button
                            nativeButton={false}
                            render={<Link href={calculator.href} />}
                            className="rounded-full bg-emerald-600 text-white hover:bg-emerald-700"
                          >
                            Abrir calculadora
                            <ArrowRight
                              data-icon="inline-end"
                              aria-hidden="true"
                            />
                          </Button>
                        </div>
                      ) : null}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="scroll-mt-20 border-y border-border bg-muted/30 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Cómo funciona
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                De la pregunta a la respuesta en tres pasos
              </h2>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Sin registro y sin complicaciones. Elige una calculadora y obtén
                un resultado claro.
              </p>
            </div>

            <ol className="mt-12 grid gap-6 sm:grid-cols-3">
              {steps.map((step) => (
                <li key={step.number}>
                  <Card className="h-full">
                    <CardContent className="pt-1">
                      <p className="text-sm font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                        {step.number}
                      </p>
                      <h3 className="mt-3 text-lg font-semibold">
                        {step.title}
                      </h3>
                      <p className="mt-2 leading-7 text-muted-foreground">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Card className="bg-muted/20">
              <CardContent className="flex flex-col items-start justify-between gap-8 py-2 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Empieza a proyectar tu ahorro.
                  </h2>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    Prueba distintas aportaciones y rentabilidades para ver cómo
                    crece tu dinero con el interés compuesto.
                  </p>
                </div>
                <Button
                  nativeButton={false}
                  render={<Link href="/compound-interest-calculator" />}
                  size="lg"
                  className="shrink-0 rounded-full bg-emerald-600 px-6 text-white hover:bg-emerald-700"
                >
                  Abrir calculadora de interés compuesto
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <BarChart3 className="size-4" aria-hidden="true" />
            </span>
            <span className="font-semibold">FinCalc</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Herramientas sencillas para decisiones financieras del día a día.
          </p>
          <p className="text-sm text-muted-foreground">
            Pensado para tomar mejores decisiones con tu dinero.
          </p>
        </div>
      </footer>
    </div>
  );
}
