import { getAllPosts } from "@/lib/posts";
import { Abertura } from "@/components/Abertura";
import { SearchBox } from "@/components/SearchBox";

export const metadata = {
  title: "Buscar artigos — Central de Ajuda Gestify",
};

export default function BuscaPage() {
  const posts = getAllPosts();

  return (
    <>
      <Abertura titulo="Buscar artigos" />
      <div className="wrap py-10 md:py-14">
        <SearchBox posts={posts} />
      </div>
    </>
  );
}
