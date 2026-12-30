"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { SITE } from "@/lib/site";

const MENU = [
  ["Início da ajuda", "/"],
  ["Como funciona", `${SITE}/#dia`],
  ["O que tem dentro", `${SITE}/#modulos`],
  ["Preços", `${SITE}/precos`],
];

const MENU_DO_CELULAR = [
  ...MENU,
  ["Entrar", `${SITE}/login`],
  ["Começar grátis", `${SITE}/#contato`],
];

/** Página da ajuda abre no mesmo lugar; página do site, em outra aba. */
function ItemDoMenu({
  nome,
  destino,
  ...resto
}: {
  nome: string;
  destino: string;
  className?: string;
  onClick?: () => void;
}) {
  return destino.startsWith("https:") ? (
    <a href={destino} target="_blank" rel="noopener noreferrer" {...resto}>
      {nome}
    </a>
  ) : (
    <Link href={destino} {...resto}>
      {nome}
    </Link>
  );
}

export function Header() {
  const [aberto, setAberto] = useState(false);
  const botaoMenu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botaoMenu.current?.focus();
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <header className="sticky top-0 z-50 border-b border-linha bg-paper">
      <div className="wrap flex items-center gap-2.5 py-3 md:py-3.5 menu:gap-3">
        <a
          href={SITE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Gestify, site"
          className="flex-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-light.svg"
            alt=""
            width={132}
            height={36}
            className="h-7 w-auto min-[381px]:h-9"
          />
        </a>

        <nav
          aria-label="Principal"
          className="ml-auto mr-3 hidden gap-[22px] menu:flex"
        >
          {MENU.map(([nome, destino]) => (
            <ItemDoMenu
              key={nome}
              nome={nome}
              destino={destino}
              className="whitespace-nowrap px-0.5 py-3 text-[15px] font-semibold text-ink-2 hover:text-ink"
            />
          ))}
        </nav>

        <Link
          href="/busca"
          onClick={() => setAberto(false)}
          className="btn btn-ghost btn-small ml-auto menu:ml-0"
        >
          <Search size={16} aria-hidden="true" />
          Buscar
        </Link>
        <a
          href={`${SITE}/login`}
          className="btn btn-ghost btn-small max-menu:hidden"
        >
          Entrar
        </a>
        <a
          href={`${SITE}/#contato`}
          className="btn btn-solid btn-small max-menu:hidden"
        >
          Começar grátis
        </a>
        <button
          ref={botaoMenu}
          type="button"
          aria-label="Menu"
          aria-expanded={aberto}
          aria-controls="menu-do-celular"
          onClick={() => setAberto((a) => !a)}
          className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-xl border-[1.5px] border-linha bg-white menu:hidden"
        >
          {aberto ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </div>

      {aberto && (
        <nav
          id="menu-do-celular"
          aria-label="Menu do celular"
          className="absolute inset-x-0 top-full grid max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-linha bg-paper px-5 pb-3.5 md:px-7 menu:hidden"
        >
          {MENU_DO_CELULAR.map(([nome, destino]) => (
            <ItemDoMenu
              key={nome}
              nome={nome}
              destino={destino}
              onClick={() => setAberto(false)}
              className="py-3 font-semibold"
            />
          ))}
        </nav>
      )}
    </header>
  );
}
