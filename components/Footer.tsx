import Link from "next/link";
import { SITE } from "@/lib/site";

// Mesmo selo que o site usa. O manual da marca pede o link para o Asaas e a proporção original.
const SELO_ASAAS =
  "https://baas.asaas.com/selos/Servicos_financeiros_Asaas-Reduzida-Positivo.svg?id=081ac70b-53b0-4ea0-ba9d-3135c77af62b";

const LINKS = [
  ["Site", SITE],
  ["Preços", `${SITE}/precos`],
  ["Contato", `${SITE}/#contato`],
  ["Entrar", `${SITE}/login`],
  ["Termos", `${SITE}/termos`],
  ["Privacidade", `${SITE}/privacidade`],
  ["Excluir dados", `${SITE}/excluir-dados`],
];

export function Footer() {
  return (
    <footer className="border-t border-linha bg-white pb-11 pt-[34px] text-[13.5px] text-ink-2">
      <div className="wrap">
        <div className="flex flex-col items-start gap-x-11 gap-y-1.5 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-y-[18px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-light.svg"
            alt="Gestify"
            width={117}
            height={32}
            className="h-8 w-auto"
          />
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6">
            <Link href="/" className="py-3 hover:underline">
              Ajuda
            </Link>
            {LINKS.map(([nome, destino]) => (
              <a
                key={nome}
                href={destino}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 hover:underline"
              >
                {nome}
              </a>
            ))}
          </nav>
          <span>@gestifyapp</span>
        </div>

        <div className="mt-[22px] flex flex-col items-start gap-5 leading-[1.6] md:flex-row">
          <a
            href="https://asaas.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Serviços financeiros prestados pelo Asaas, abre em nova aba"
            className="flex-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SELO_ASAAS}
              alt="Serviços financeiros por Asaas"
              width={120}
              height={36}
              loading="lazy"
            />
          </a>
          <p>
            Os serviços financeiros disponíveis no Gestify são prestados pelo{" "}
            <a
              href="https://asaas.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              ASAAS GESTÃO FINANCEIRA S.A.
            </a>
            , instituição de pagamento autorizada pelo Banco Central do Brasil.
            A FC Soluções Tecnológicas LTDA atua exclusivamente como integradora
            tecnológica, não sendo instituição financeira.
          </p>
        </div>

        <p className="mt-4">
          &copy; {new Date().getFullYear()} FC Soluções Tecnológicas LTDA.
        </p>
      </div>
    </footer>
  );
}
