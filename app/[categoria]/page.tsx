import { notFound } from "next/navigation";
import {
  getAllCategorias,
  getPostsByCategoria,
  CATEGORIA_LABELS,
} from "@/lib/posts";
import { Abertura } from "@/components/Abertura";
import { PostCard } from "@/components/PostCard";

export function generateStaticParams() {
  return getAllCategorias().map((c) => ({ categoria: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { categoria: string };
}) {
  const label = CATEGORIA_LABELS[params.categoria];
  if (!label) return {};
  return { title: `${label} — Central de Ajuda Gestify` };
}

export default function CategoriaPage({
  params,
}: {
  params: { categoria: string };
}) {
  const label = CATEGORIA_LABELS[params.categoria];
  if (!label) notFound();

  const posts = getPostsByCategoria(params.categoria);
  if (posts.length === 0) notFound();

  return (
    <>
      <Abertura titulo={`Artigos sobre ${label.toLowerCase()}`}>
        <p className="tag mb-4">{label}</p>
      </Abertura>
      <div className="wrap grid gap-5 py-10 md:grid-cols-2 md:py-14">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}
