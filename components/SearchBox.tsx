"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { PostMeta } from "@/lib/posts";
import { PostCard } from "./PostCard";

export function SearchBox({ posts }: { posts: PostMeta[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;

    return posts.filter((post) => {
      const haystack = [
        post.title,
        post.description,
        post.categoria,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [query, posts]);

  return (
    <div>
      <div className="relative max-w-[820px]">
        <Search
          size={20}
          aria-hidden="true"
          className="pointer-events-none absolute left-[18px] top-1/2 -translate-y-1/2 text-ink-2"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar artigos"
          placeholder="Buscar por palavra-chave, categoria ou tag..."
          className="min-h-[56px] w-full text-ellipsis rounded-full border-[1.5px] border-[#7d8f82] bg-white py-3 pl-12 pr-5 text-base text-ink placeholder:text-[#5f7267] placeholder:opacity-100"
        />
      </div>

      <p aria-live="polite" className="mt-4 text-[15px] font-semibold text-ink-2">
        <span className="font-numero text-verde">{results.length}</span>{" "}
        {results.length === 1 ? "artigo encontrado" : "artigos encontrados"}
      </p>

      {results.length === 0 ? (
        <div className="card mt-6 max-w-[820px] p-6 md:p-8">
          <h2 className="text-[21px] leading-[1.3] [overflow-wrap:anywhere]">
            Nada encontrado para “{query.trim()}”
          </h2>
          <p className="mt-2 text-ink-2">
            Confira a grafia ou tente uma palavra só, como “pix” ou “agenda”.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {results.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
