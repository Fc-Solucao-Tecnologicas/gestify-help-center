import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentProps } from "react";
import remarkGfm from "remark-gfm";
import { Abertura } from "@/components/Abertura";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

// Tabela larga rola de lado no celular, sem empurrar a página.
function TabelaRolavel(props: ComponentProps<"table">) {
  return (
    <div className="my-7 overflow-x-auto rounded-[14px] border border-linha bg-white" role="region" aria-label="Tabela" tabIndex={0}>
      <table {...props} />
    </div>
  );
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    categoria: post.categoriaSlug,
    slug: post.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { categoria: string; slug: string };
}) {
  const post = getPostBySlug(params.categoria, params.slug);
  if (!post) return {};
  return {
    title: `${post.title} — Central de Ajuda Gestify`,
    description: post.description,
  };
}

function formatDate(iso: string) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    // A data do artigo não tem hora: sem isto, no Brasil ela volta um dia.
    timeZone: "UTC",
  }).format(new Date(iso));
}

export default function PostPage({
  params,
}: {
  params: { categoria: string; slug: string };
}) {
  const post = getPostBySlug(params.categoria, params.slug);
  if (!post) notFound();

  return (
    <article>
      <Abertura titulo={post.title} descricao={post.description} estreita>
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link
            href={`/${post.categoriaSlug}`}
            className="tag transition-colors hover:bg-lima hover:text-ink"
          >
            {post.categoria}
          </Link>
          {post.date && (
            <time
              dateTime={post.date}
              className="font-numero text-[13px] font-medium text-[#cfe3d4]"
            >
              {formatDate(post.date)}
            </time>
          )}
        </div>
      </Abertura>

      <div className="wrap-artigo py-10 md:py-14">
        <div className="prose">
          <MDXRemote
            source={post.content}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            components={{ table: TabelaRolavel }}
          />
        </div>

        {post.tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2 border-t border-linha pt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border-[1.5px] border-linha bg-white px-3 py-1 text-[13px] font-semibold text-ink-2"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
