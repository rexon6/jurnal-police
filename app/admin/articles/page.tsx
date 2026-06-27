import { Plus, Edit, Trash2 } from "lucide-react";

export default function ArticleManagement() {
  // Dummy Data
  const articles = [
    { id: 1, title: "Kapolri Instruksikan Berantas Judi Online", category: "Nasional", status: "Published", date: "27 Jun 2026", author: "Budi Santoso" },
    { id: 2, title: "Investigasi: Aliran Dana Gelap di Proyek Fiktif", category: "Investigasi", status: "Draft", date: "27 Jun 2026", author: "Ayu Lestari" },
    { id: 3, title: "Operasi Zebra Candi Jaring Ribuan Pelanggar", category: "Daerah", status: "Published", date: "26 Jun 2026", author: "Joko Anwar" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Manajemen Artikel</h1>
          <p className="text-zinc-500 text-sm mt-1">Tulis, edit, dan kelola publikasi berita.</p>
        </div>
        <button className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-md font-medium text-sm flex items-center transition">
          <Plus className="w-4 h-4 mr-2" />
          Tulis Berita
        </button>
      </div>

      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50 text-zinc-500 border-b border-zinc-200 text-sm">
                <th className="px-6 py-4 font-medium">Judul Artikel</th>
                <th className="px-6 py-4 font-medium">Kategori</th>
                <th className="px-6 py-4 font-medium">Penulis</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Tanggal</th>
                <th className="px-6 py-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-sm">
              {articles.map((article) => (
                <tr key={article.id} className="hover:bg-zinc-50 transition">
                  <td className="px-6 py-4 font-medium text-zinc-900 w-1/3">
                    {article.title}
                  </td>
                  <td className="px-6 py-4 text-zinc-600">{article.category}</td>
                  <td className="px-6 py-4 text-zinc-600">{article.author}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      article.status === 'Published'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-zinc-200 text-zinc-700'
                    }`}>
                      {article.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-600">{article.date}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2 text-zinc-400">
                      <button className="hover:text-blue-600 p-1"><Edit className="w-4 h-4" /></button>
                      <button className="hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Dummy */}
        <div className="p-4 border-t border-zinc-200 flex items-center justify-between text-sm text-zinc-500">
          <span>Menampilkan 1 hingga 3 dari 8,234 artikel</span>
          <div className="flex space-x-1">
            <button className="px-3 py-1 border rounded hover:bg-zinc-50 disabled:opacity-50">Prev</button>
            <button className="px-3 py-1 border rounded bg-zinc-900 text-white">1</button>
            <button className="px-3 py-1 border rounded hover:bg-zinc-50">2</button>
            <button className="px-3 py-1 border rounded hover:bg-zinc-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
