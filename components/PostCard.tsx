import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

function formatDate(iso: string) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    // A data do artigo não tem hora: sem isto, no Brasil ela volta um dia.
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/${post.categoriaSlug}/${post.slug}`}
      className="card group block p-5 transition-colors md:p-6 hover:border-verde"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="tag">{post.categoria}</span>
        <time dateTime={post.date} className="whitespace-nowrap font-numero text-[12px] font-medium text-ink-2">
          {formatDate(post.date)}
        </time>
      </div>

      <h3 className="text-[19px] leading-[1.3] transition-colors group-hover:text-verde">
        {post.title}
      </h3>

      {post.description && (
        <p className="mt-2 text-[15px] text-ink-2">
          {post.description}
        </p>
      )}
    </Link>
  );
}
