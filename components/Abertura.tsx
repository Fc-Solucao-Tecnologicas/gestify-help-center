import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Faixa escura do topo das páginas internas, com o título da página. */
export function Abertura({
  titulo,
  descricao,
  estreita = false,
  children,
}: {
  titulo: string;
  descricao?: string;
  /** Alinha com a coluna de leitura do artigo. */
  estreita?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="abertura abertura-curta">
      <div className={estreita ? "wrap-artigo" : "wrap"}>
        <Link href="/" className="voltar">
          <ArrowLeft size={16} aria-hidden="true" />
          Voltar para o início
        </Link>
        {children}
        <h1>{titulo}</h1>
        {descricao && <p className="abertura-sub">{descricao}</p>}
      </div>
    </div>
  );
}
