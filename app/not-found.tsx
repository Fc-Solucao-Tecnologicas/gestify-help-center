import Link from "next/link";

export default function NotFound() {
  return (
    <div className="abertura">
      <div className="wrap">
        <h1>Página não encontrada</h1>
        <p className="abertura-sub">
          O endereço pode ter mudado. Procure o artigo pela busca.
        </p>
        <Link href="/busca" className="btn btn-lima mt-7">
          Buscar um artigo
        </Link>
      </div>
    </div>
  );
}
