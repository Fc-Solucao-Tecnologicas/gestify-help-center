import Link from "next/link";

type Categoria = { slug: string; label: string; count: number };

/** Quadro de categorias da abertura, no desenho do cartão da agenda do site. */
export function CategoriaList({ categorias }: { categorias: Categoria[] }) {
  if (categorias.length === 0) return null;

  return (
    <section
      aria-labelledby="titulo-categorias"
      className="rounded-[26px] border border-[#33503f] bg-[#1b3528] p-4 shadow-[0_24px_50px_rgba(0,0,0,.3)] md:p-6"
    >
      <h2 id="titulo-categorias" className="mb-3.5 text-[20px]">
        Categorias
      </h2>
      <ul>
        {categorias.map((categoria) => (
          <li key={categoria.slug} className="border-t border-[#33503f]">
            <Link
              href={`/${categoria.slug}`}
              className="flex min-h-[46px] items-center justify-between gap-3 py-2.5 font-semibold transition-colors hover:text-lima"
            >
              {categoria.label}
              <span className="whitespace-nowrap font-numero text-[13.5px] font-medium text-[#8ce0b4]">
                {categoria.count} {categoria.count === 1 ? "artigo" : "artigos"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
