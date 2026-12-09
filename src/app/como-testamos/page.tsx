import { LegalDocument } from "@/components/layout/legal-document";
import { TrustPageJsonLd } from "@/components/news/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { HOW_WE_TEST_TITLE } from "@/lib/titles";
import type { Metadata } from "next";
import Link from "next/link";

const description =
  "O método do The Zero para reviews, comparativos e guias: o que avaliamos, como chegamos ao veredito, independência em relação às marcas e como divulgamos unidades emprestadas ou patrocinadas.";

const updated = "9 de dezembro de 2026";

export const metadata: Metadata = buildPageMetadata({
  title: HOW_WE_TEST_TITLE,
  description,
  path: "/como-testamos",
  brand: "never",
  imagePath: "/opengraph-image",
  imageAlt: HOW_WE_TEST_TITLE,
});

export default function HowWeTestPage() {
  return (
    <LegalDocument
      kicker="Método"
      title="Como avaliamos: método e critérios de review"
      lede="Critérios claros, preço em real com data, fonte para cada número e um veredito que cabe numa frase. Independência em relação às marcas."
      updated={updated}
      jsonLd={
        <TrustPageJsonLd
          path="/como-testamos"
          name={HOW_WE_TEST_TITLE}
          description={description}
        />
      }
    >
      <p>
        The Zero publica review, comparativo, guia, a série{" "}
        <Link href="/vale-a-pena">Vale a pena?</Link> e{" "}
        <Link href="/tutoriais">tutoriais</Link> no mesmo newsroom das
        notícias. O formato muda o que a página promete. Não muda a regra:
        se o número não tem fonte, ele não entra.
      </p>

      <h2>O que avaliamos em um review</h2>
      <p>
        Um review do The Zero responde a uma pergunta prática: este produto
        vale o que custa no Brasil, e para quem? Para chegar lá, olhamos o
        conjunto, não um número isolado:
      </p>
      <ul>
        <li>
          <strong>Desempenho no uso real:</strong> jogos, aplicativos e
          tarefas do dia a dia, com a configuração e a versão de software
          registradas na matéria.
        </li>
        <li>
          <strong>Bateria e consumo:</strong> autonomia em cenários descritos
          (vídeo, navegação, jogo) e comportamento de carga.
        </li>
        <li>
          <strong>Tela, som, câmera e construção:</strong> qualidade
          percebida e medida, acabamento e ergonomia.
        </li>
        <li>
          <strong>Software e suporte:</strong> sistema, atualizações
          prometidas, garantia e assistência no Brasil.
        </li>
        <li>
          <strong>Preço e custo total:</strong> valor em reais na loja
          oficial ou no varejo, com data, frete, imposto de importação quando
          houver e alternativas na mesma faixa.
        </li>
      </ul>
      <p>
        Cada número publicado tem origem identificada: medição feita pela
        redação, ficha do fabricante ou avaliação independente citada com link. Quando
        o dado vem de terceiro, o texto diz de quem é.
      </p>

      <h2>Como chegamos ao veredito</h2>
      <p>
        Reviews, comparativos e a série{" "}
        <Link href="/vale-a-pena">Vale a pena?</Link> abrem com um card de
        veredito: <strong>Comprar</strong>, <strong>Esperar</strong> ou{" "}
        <strong>Pular</strong>, com prós, contras e para quem o produto faz
        sentido. Não usamos nota de 0 a 10. O veredito é uma recomendação de
        compra em palavras, sustentada pelos critérios acima, e é decidido
        antes de qualquer link de afiliado.
      </p>
      <p>
        O peso de cada critério depende do produto e de quem compra. Em um
        console portátil, bateria e biblioteca pesam mais; em um celular de
        entrada, suporte de software e preço. A matéria explica qual
        critério decidiu a recomendação.
      </p>

      <h2>Como a conclusão é escrita</h2>
      <ul>
        <li>
          <strong>Review</strong> descreve o que a avaliação do produto
          sustenta: para quem serve, o que o anúncio infla, o que fica de
          fora. Sem nota numérica.
        </li>
        <li>
          <strong>Comparativo</strong> coloca dois ou mais produtos no mesmo
          patamar. Armazenamento, edição e data do preço precisam ser os
          mesmos. Misturar 256 GB de um com 512 GB do outro e chamar de
          empate é erro de método.
        </li>
        <li>
          <strong>Guia</strong> responde uma decisão (o que olhar, o que
          recusar) com critério nomeado. Não é lista de “melhores” sem
          corte.
        </li>
        <li>
          <strong>Vale a pena?</strong> abre com um veredito curto: comprar,
          esperar ou ficar na geração anterior. Em seguida diz para quem
          vale, para quem não vale, o preço no Brasil com data, alternativas
          e as perguntas que a busca repete.
        </li>
        <li>
          <strong>Tutorial</strong> é passo a passo. Requisito, ordem, o que
          fazer quando a tela não bate com o texto, e o que o botão não
          apaga. Sem JSON-LD de HowTo: o Google aposentou esse rich result, e
          a casa não emite markup que a busca não usa.
        </li>
      </ul>

      <h2 id="independencia">Independência em relação às marcas</h2>
      <p>
        Fabricantes, lojas e assessorias não têm acesso antecipado ao
        veredito, não revisam o texto antes da publicação e não pagam por
        recomendação. Publicidade e links de afiliado, quando existem,
        financiam o newsroom e não mudam a conclusão, a ordem das opções nem
        o preço exibido. As regras completas estão na{" "}
        <Link href="/politica-editorial">política editorial</Link>.
      </p>

      <h2 id="unidades">Unidades emprestadas, enviadas ou patrocinadas</h2>
      <ul>
        <li>
          Quando a unidade avaliada é emprestada ou enviada por fabricante,
          assessoria ou loja, a matéria informa isso junto ao texto, com quem
          forneceu e se a unidade foi devolvida.
        </li>
        <li>
          Conteúdo patrocinado, quando houver, é identificado como tal e fica
          separado da avaliação editorial.
        </li>
        <li>
          A origem da unidade não altera o método nem o veredito. O produto é
          avaliado pelos mesmos critérios, seja comprado, emprestado ou
          enviado.
        </li>
      </ul>

      <h2 id="precos">Preço em real</h2>
      <p>
        Preço em R$ sai da página da loja — fabricante ou varejo com nome —
        e leva a data da consulta no texto. Não usamos média sem fonte,
        print de grupo de WhatsApp nem anúncio sem vendedor. Cotação de
        dólar, quando aparece, também leva data. Converter US$ e chamar o
        resultado de “preço no Brasil” é outra conta: falta imposto, frete e
        quem responde pela garantia.
      </p>
      <p>
        A etiqueta muda no mesmo dia. A data no parágrafo é a da consulta,
        não uma trava. Se você vai pagar, abra a loja de novo. Quando o
        preço do texto envelhece e a redação confere outra vez, o parágrafo
        muda e a matéria ganha <code>updated</code>. Não redatamos uma
        página só para a busca achar que ela é nova.
      </p>

      <h2 id="atualizacao">Quando o texto muda</h2>
      <p>
        Notícia fica com a data do dia em que saiu. Evergreen volta a ser
        editado quando o preço, a lista de aparelhos ou o passo a passo
        mudam de verdade. Correção de erro segue a{" "}
        <Link href="/politica-editorial#correcoes">política editorial</Link>:
        o trecho é reescrito e a data de atualização aparece no topo da
        matéria.
      </p>
      <p>
        Pauta e correção:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. Quem publica, e o
        que ainda não está no cadastro da casa, está em{" "}
        <Link href="/sobre#quem-publica">Quem publica</Link>.
      </p>
    </LegalDocument>
  );
}
