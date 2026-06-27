import { notFound } from "next/navigation";
import { getArticleBySlug, articles, Article } from "@/app/data/articles";
import PublicNavbar from "@/app/components/PublicNavbar";
import PublicFooter from "@/app/components/PublicFooter";
import { Clock, User, ArrowLeft, Share2 } from "lucide-react";
import Link from "next/link";

export async function generateStaticParams() {
  return articles.map((a: Article) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: `${article.title} | Jurnal Police`,
    description: article.desc,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = articles
    .filter((a: Article) => a.slug !== article!.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      <PublicNavbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
          <Link
            href="/"
            className="hover:text-red-700 flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" /> Beranda
          </Link>
          <span>/</span>
          <span className="text-red-700 font-semibold uppercase">
            {article!.cat}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Konten Artikel */}
          <article className="lg:col-span-2">
            {/* Label Kategori */}
            <span className="inline-block bg-red-700 text-white text-xs font-bold px-3 py-1 mb-4 uppercase tracking-wider">
              {article!.cat}
            </span>

            {/* Judul */}
            <h1 className="text-3xl md:text-4xl font-black text-zinc-950 leading-tight mb-4">
              {article!.title}
            </h1>

            {/* Lead */}
            <p className="text-lg text-zinc-600 font-medium leading-relaxed border-l-4 border-red-700 pl-4 mb-6">
              {article!.desc}
            </p>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500 pb-4 border-b border-zinc-200 mb-6">
              <div className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-red-700" />
                <span className="font-semibold text-zinc-700">
                  {article!.author}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-red-700" />
                <span>{article!.time}</span>
              </div>
            </div>

            {/* Gambar Utama */}
            <div className="relative w-full overflow-hidden rounded-sm mb-8 bg-zinc-200">
              <img
                src={article!.img}
                alt={article!.title}
                className="w-full h-[300px] md:h-[460px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-white text-xs">
                  📷 Foto: {article!.author} / Jurnal Police
                </p>
              </div>
            </div>

            {/* Isi Artikel */}
            <div
              className="
                [&_p]:text-zinc-700 [&_p]:leading-relaxed [&_p]:mb-5 [&_p]:text-base
                [&_h3]:text-xl [&_h3]:font-black [&_h3]:text-zinc-900 [&_h3]:mt-8 [&_h3]:mb-3
                [&_blockquote]:border-l-4 [&_blockquote]:border-red-700
                [&_blockquote]:bg-red-50 [&_blockquote]:p-4 [&_blockquote]:rounded-r-sm
                [&_blockquote]:text-zinc-700 [&_blockquote]:font-medium [&_blockquote]:my-6
              "
              dangerouslySetInnerHTML={{ __html: article!.content }}
            />

            {/* Share */}
            <div className="mt-10 pt-6 border-t border-zinc-200">
              <p className="text-sm font-bold text-zinc-700 mb-3 flex items-center gap-2">
                <Share2 className="w-4 h-4 text-red-700" /> Bagikan Artikel Ini
              </p>
              <div className="flex gap-3">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    `https://jurnalpolice.com/berita/${article!.slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-sm transition-colors"
                >
                  <span className="font-bold text-base leading-none">f</span>{" "}
                  Facebook
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    article!.title
                  )}&url=${encodeURIComponent(
                    `https://jurnalpolice.com/berita/${article!.slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-4 py-2 rounded-sm transition-colors"
                >
                  <span className="font-bold">𝕏</span> Twitter / X
                </a>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-8">
            {/* Berita Terkait */}
            <div className="bg-white border border-zinc-200 p-5 shadow-sm">
              <div className="border-b-2 border-red-700 pb-2 mb-4">
                <h3 className="text-base font-black uppercase text-zinc-900">
                  Berita <span className="text-red-700">Terkait</span>
                </h3>
              </div>
              <ul className="space-y-5">
                {related.map((rel: Article) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/berita/${rel.slug}`}
                      className="flex gap-3 group"
                    >
                      <div className="w-20 h-16 shrink-0 overflow-hidden rounded-sm bg-zinc-100">
                        <img
                          src={rel.img}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div>
                        <span className="text-red-700 font-bold text-[10px] uppercase">
                          {rel.cat}
                        </span>
                        <h4 className="text-sm font-bold text-zinc-800 leading-snug group-hover:text-red-700 transition-colors line-clamp-3 mt-0.5">
                          {rel.title}
                        </h4>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Iklan */}
            <div className="w-full h-[250px] bg-zinc-200 flex flex-col items-center justify-center text-zinc-400 border border-zinc-300">
              <span className="text-xs mb-1">ADVERTISEMENT</span>
              <span className="font-medium text-sm">300 x 250</span>
            </div>

            {/* Kembali ke Beranda */}
            <Link
              href="/"
              className="flex items-center justify-center gap-2 w-full py-3 border-2 border-zinc-900 text-zinc-900 font-bold hover:bg-zinc-900 hover:text-white transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
            </Link>
          </aside>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
