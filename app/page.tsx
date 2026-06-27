import Link from "next/link";
import PublicNavbar from "./components/PublicNavbar";
import PublicFooter from "./components/PublicFooter";
import { Clock } from "lucide-react";
import { articles, Article } from "@/app/data/articles";

const heroArticle = articles[4]; // Investigasi sebagai headline utama
const subArticles = [articles[2], articles[3]]; // Kriminal & Nasional di kanan

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      <PublicNavbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6">

        {/* HERO SECTION (Headline Utama) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-1 lg:gap-4 mb-10">
          {/* Berita Utama Besar */}
          <Link href={`/berita/${heroArticle.slug}`} className="lg:col-span-8 relative group overflow-hidden bg-black rounded-sm cursor-pointer block">
            <img
              src={heroArticle.img}
              alt={heroArticle.title}
              className="w-full h-[300px] md:h-[450px] object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />
            <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent w-full">
              <span className="bg-red-700 text-white text-xs font-bold px-2.5 py-1 mb-3 inline-block">{heroArticle.cat}</span>
              <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight group-hover:text-red-400 transition-colors">
                {heroArticle.title}
              </h2>
              <div className="flex items-center text-zinc-300 text-xs mt-3">
                <span className="font-semibold text-white">{heroArticle.author}</span>
                <span className="mx-2">•</span>
                <Clock className="w-3 h-3 mr-1" /> {heroArticle.time}
              </div>
            </div>
          </Link>

          {/* Sub Headline Berita (Kanan) */}
          <div className="lg:col-span-4 grid grid-cols-1 gap-1 md:gap-4 mt-1 lg:mt-0">
            {subArticles.map((news) => (
              <Link key={news.slug} href={`/berita/${news.slug}`} className="relative group overflow-hidden bg-black rounded-sm cursor-pointer h-[220px] block">
                <img
                  src={news.img}
                  alt={news.title}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute bottom-0 left-0 p-4 bg-gradient-to-t from-black via-black/70 to-transparent w-full">
                  <span className="text-red-500 font-bold text-xs mb-1 block">{news.cat}</span>
                  <h3 className="text-lg font-bold text-white leading-snug group-hover:text-red-400 transition-colors">
                    {news.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* IKLAN TENGAH */}
        <div className="w-full bg-zinc-200 h-[100px] flex items-center justify-center text-zinc-500 text-sm font-medium mb-10">
          Banner Ads (970x90) / Google AdSense Ready
        </div>

        {/* KONTEN BAWAH (Kiri: Berita Terbaru, Kanan: Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Kolom Kiri: Berita Terbaru */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-6">
              <h3 className="text-2xl font-black text-black uppercase tracking-tight">Berita <span className="text-red-700">Terbaru</span></h3>
            </div>

            <div className="space-y-6">
              {articles.map((item: Article) => (
                <Link key={item.slug} href={`/berita/${item.slug}`} className="block">
                  <article className="flex flex-col md:flex-row gap-4 group cursor-pointer border-b border-zinc-200 pb-6">
                    <div className="w-full md:w-1/3 h-40 overflow-hidden rounded-sm bg-zinc-200 shrink-0">
                      <img
                        src={item.img}
                        alt="Thumbnail"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="w-full md:w-2/3 flex flex-col justify-center">
                      <span className="text-red-700 font-bold text-xs uppercase mb-2">{item.cat}</span>
                      <h4 className="text-xl font-bold text-zinc-900 leading-snug group-hover:text-red-700 transition-colors mb-2">
                        {item.title}
                      </h4>
                      <p className="text-zinc-600 text-sm line-clamp-2 mb-3">
                        {item.desc}
                      </p>
                      <div className="text-zinc-400 text-xs flex items-center">
                        <Clock className="w-3 h-3 mr-1" /> {item.time}
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>

            {/* Tombol Load More */}
            <button className="w-full mt-6 py-3 border-2 border-zinc-900 text-zinc-900 font-bold hover:bg-zinc-900 hover:text-white transition-colors">
              MUAT LEBIH BANYAK
            </button>
          </div>

          {/* Kolom Kanan: Sidebar (Trending & Iklan) */}
          <aside className="lg:col-span-1 space-y-8">

            {/* Widget Trending */}
            <div className="bg-white border border-zinc-200 p-5 shadow-sm">
              <div className="flex items-center border-b-2 border-red-700 pb-2 mb-4">
                <h3 className="text-lg font-black uppercase text-zinc-900">Trending <span className="text-red-700">News</span></h3>
              </div>
              <ul className="space-y-4">
                {articles.slice(0, 4).map((art: Article, idx: number) => (
                  <li key={art.slug}>
                    <Link href={`/berita/${art.slug}`} className="flex gap-3 group">
                      <span className="text-3xl font-black text-zinc-200 group-hover:text-red-700 transition-colors shrink-0">
                        0{idx + 1}
                      </span>
                      <div className="pt-1.5">
                        <h4 className="text-sm font-bold text-zinc-800 leading-snug group-hover:text-red-700 transition">
                          {art.title}
                        </h4>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Widget Iklan Kotak (Medium Rectangle) */}
            <div className="w-full h-[250px] bg-zinc-200 flex flex-col items-center justify-center text-zinc-400 border border-zinc-300">
              <span className="text-xs mb-1">ADVERTISEMENT</span>
              <span className="font-medium text-sm">300 x 250</span>
            </div>

          </aside>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
