import { Eye, FileText, TrendingUp, Users } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { title: "Total Views", value: "2.4M", icon: Eye, trend: "+12.5%", color: "text-blue-600" },
    { title: "Artikel Aktif", value: "8,234", icon: FileText, trend: "+3.2%", color: "text-emerald-600" },
    { title: "Komentar Baru", value: "1,203", icon: Users, trend: "+18.1%", color: "text-amber-600" },
    { title: "Avg. Time on Page", value: "3m 42s", icon: TrendingUp, trend: "+5.4%", color: "text-purple-600" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Dashboard Overview</h1>
        <p className="text-zinc-500 text-sm mt-1">Pantau performa portal berita Jurnal Police hari ini.</p>
      </div>

      {/* Grid Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-zinc-500">{stat.title}</p>
                <h3 className="text-2xl font-bold text-zinc-900 mt-1">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-lg bg-zinc-50 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-emerald-600 font-medium">{stat.trend}</span>
              <span className="text-zinc-400 ml-2">vs bulan lalu</span>
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder untuk Grafik & Berita Trending */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-zinc-200 shadow-sm h-96 flex items-center justify-center">
          <p className="text-zinc-400">Area Grafik Traffic Realtime (Gunakan Recharts/Chart.js)</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm h-96 overflow-y-auto">
          <h3 className="font-bold text-zinc-900 mb-4 border-b pb-2">Trending Hari Ini</h3>
          {/* List Dummy */}
          <ul className="space-y-4">
            {[1, 2, 3, 4, 5].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-red-100 text-red-700 flex items-center justify-center font-bold text-xs shrink-0">
                  #{item}
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-800 line-clamp-2 leading-tight">
                    Penggerebekan Sindikat Narkoba Internasional di Pelabuhan...
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">125k views • 1 jam lalu</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}