"use client";

import { useState } from "react";
import { brlToCents, monthlyUseCost } from "@/lib/repair-cost";

const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function RepairCostCalculator() {
  const [fields, setFields] = useState({ repair: "", repairMonths: "", replacement: "", replacementMonths: "" });
  const [submitted, setSubmitted] = useState(false);
  const cost = (a: string, b: string) => {
    const cents = brlToCents(a);
    return cents !== null && /^\d{1,3}$/.test(b) ? monthlyUseCost(cents, Number(b)) : null;
  };
  const repair = cost(fields.repair, fields.repairMonths);
  const replacement = cost(fields.replacement, fields.replacementMonths);
  const money = (cents: number) => reais.format(cents / 100);
  const options = [
    { title: "Consertar", value: "repair", months: "repairMonths" },
    { title: "Trocar", value: "replacement", months: "replacementMonths" },
  ] as const;

  return (
    <form className="mt-7 space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
      <p id="repair-cost-format" className="text-sm text-muted">
        Digite valores em reais sem separador de milhar (ex.: 1800,50). Estime de 1 a 120 meses para cada opção.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {options.map(({ title, value, months }) => (
          <fieldset key={value} className="min-w-0 rounded border border-border p-4">
            <legend className="px-2 font-semibold">{title}</legend>
            <label className="block text-sm" htmlFor={value}>Custo total (R$)</label>
            <input id={value} inputMode="decimal" aria-describedby="repair-cost-format" className="mb-3 mt-1 min-h-11 w-full rounded border border-border bg-bg px-3" value={fields[value]} maxLength={11} onChange={(e) => { setFields({ ...fields, [value]: e.target.value }); setSubmitted(false); }} />
            <label className="block text-sm" htmlFor={months}>Meses de uso estimado</label>
            <input id={months} inputMode="numeric" aria-describedby="repair-cost-format" className="mt-1 min-h-11 w-full rounded border border-border bg-bg px-3" value={fields[months]} maxLength={3} onChange={(e) => { setFields({ ...fields, [months]: e.target.value }); setSubmitted(false); }} />
          </fieldset>
        ))}
      </div>
      <button className="min-h-11 rounded border border-border bg-surface-raised px-4 font-semibold hover:text-accent" type="submit">Comparar custos</button>
      <div role="status" aria-live="polite" className="text-sm">
        {submitted && (repair === null || replacement === null ? (
          <p>Preencha os dois valores e os dois prazos. Use só números e o separador decimal.</p>
        ) : (
          <div className="space-y-2 border-l-2 border-accent pl-3">
            <p><strong>Consertar:</strong> {money(repair)} por mês de uso estimado.</p>
            <p><strong>Trocar:</strong> {money(replacement)} por mês de uso estimado.</p>
            <p>{repair === replacement ? "Empate nesses cenários, considerando o arredondamento." : `Diferença estimada: ${money(Math.abs(repair - replacement))} por mês a favor de ${repair < replacement ? "consertar" : "trocar"}.`} Refaça a conta com um prazo menor para ver o que muda.</p>
          </div>
        ))}
      </div>
    </form>
  );
}
