import { PageShell } from "@/components/layout/page-shell";
import { Breadcrumbs } from "@/components/news/breadcrumbs";
import { RepairCostCalculator } from "@/components/tools/repair-cost-calculator";
import { buildPageMetadata } from "@/lib/metadata";
import Link from "next/link";

const path = "/ferramentas/reparar-ou-trocar";
const title = "Consertar ou trocar? Compare o custo por mês";
const description = "Calcule o custo por mês de uso de dois orçamentos e veja o que muda antes de consertar ou trocar um celular ou notebook.";

export const metadata = buildPageMetadata({ title, description, path, brand: "always", imagePath: "/opengraph-image", imageAlt: title });

export default function RepairOrReplacePage() {
  return (
    <PageShell width="narrow">
      <Breadcrumbs items={[{ href: "/", label: "Newsroom" }, { href: "/ferramentas", label: "Ferramentas" }, { label: "Consertar ou trocar" }]} />
      <p className="eyebrow page-kicker">Ferramenta do The Zero</p>
      <h1 className="page-title mt-3 font-extrabold text-balance">{title}</h1>
      <p className="lede mt-4">O conserto costuma custar menos agora, mas a comparação muda se você espera usar o aparelho por menos tempo. Coloque os dois cenários lado a lado, com os seus orçamentos.</p>
      <RepairCostCalculator />
      <div className="legal-prose mt-9">
        <h2>O que colocar no orçamento</h2>
        <p>No reparo, some peça, mão de obra e qualquer transporte que de fato pagará. Na troca, some o que precisa para o novo aparelho funcionar no mesmo uso: carregador compatível, acessório indispensável ou transferência de dados, se contratada. Não inclua um desconto que a loja ainda não confirmou.</p>
        <h2>Como ler o resultado</h2>
        <p>A conta divide custo total por meses de uso estimado, sem supor taxa de juros, preço de revenda ou durabilidade. Num exemplo hipotético, R$ 600 por 12 meses e R$ 1.800 por 36 meses empatam em R$ 50 por mês. Se o reparo render só seis meses, o primeiro cenário passa a R$ 100 por mês. O tempo precisa vir do seu caso, não do exemplo.</p>
        <p>Compare também o que a conta não mede: se a assistência consegue confirmar a peça, quanto tempo você fica sem o aparelho, se o fabricante ainda fornece atualizações e se você depende dele para trabalho ou banco. Custo menor não torna uma opção automaticamente adequada.</p>
        <p>Os valores ficam nesta página e não são enviados pelo formulário.</p>
        <h2>Antes de decidir</h2>
        <ul>
          <li><Link href="/noticia/troca-de-tela-original-vs-paralela">O que pedir no orçamento de uma troca de tela</Link></li>
          <li><Link href="/noticia/notebook-usado-empresarial-checklist">Como avaliar um notebook usado antes de pagar</Link></li>
          <li><Link href="/noticia/garantia-estendida-quando-recusar">Como ler a cobertura de uma garantia estendida</Link></li>
        </ul>
      </div>
    </PageShell>
  );
}
