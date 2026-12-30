import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts, getAllCategorias } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import { CategoriaList } from "@/components/CategoriaList";

export default function HomePage() {
  const posts = getAllPosts();
  const categorias = getAllCategorias();
  const destaques = posts.slice(0, 6);

  return (
    <>
      <div className="abertura">
        <div className="wrap grid items-center gap-9 min-[821px]:grid-cols-[1.05fr_.95fr] min-[821px]:gap-12">
          <div className="min-w-0">
            <p className="mb-4 font-bold text-[#8ce0b4]">
              Central de Ajuda Gestify
            </p>
            <h1 className="abertura-titulo">
              Encontre a <span className="text-lima">resposta certa</span>, sem
              precisar abrir um chamado.
            </h1>
            <p className="abertura-sub">
              Artigos organizados por categoria — do primeiro profissional
              cadastrado até o fechamento do mês no financeiro.
            </p>
            <Link href="/busca" className="btn btn-lima mt-7 max-md:w-full">
              Buscar um artigo
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <CategoriaList categorias={categorias} />
        </div>
      </div>

      <section className="wrap py-[52px] md:py-[72px]">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h2 className="text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.1]">
            Artigos recentes
          </h2>
          <Link href="/busca" className="btn btn-ghost btn-small">
            Ver todos
          </Link>
        </div>

        {destaques.length === 0 ? (
          <div className="card flex items-center justify-center p-10">
            <p className="text-ink-2">Nenhum artigo publicado ainda.</p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {destaques.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
