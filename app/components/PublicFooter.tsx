export default function PublicFooter() {
    return (
        <footer className="bg-zinc-950 text-zinc-400 py-12 mt-12 border-t-4 border-red-700">
            <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-3xl font-extrabold tracking-tighter text-white mb-4">
                        JURNAL<span className="text-red-600">POLICE</span>
                    </h2>
                    <p className="text-sm leading-relaxed mb-6 max-w-md">
                        Portal berita hukum, kriminal, dan kepolisian terdepan di Indonesia. Menyajikan informasi aktual, tajam, dan tepercaya secara real-time.
                    </p>
                    <p className="text-xs">© 2026 Jurnal Police Network. All rights reserved.</p>
                </div>
                <div>
                    <h3 className="text-white font-bold mb-4 uppercase text-sm">Kategori</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-red-500 transition">Nasional</a></li>
                        <li><a href="#" className="hover:text-red-500 transition">Kriminal & Hukum</a></li>
                        <li><a href="#" className="hover:text-red-500 transition">Investigasi Khusus</a></li>
                        <li><a href="#" className="hover:text-red-500 transition">Kabar Daerah</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-white font-bold mb-4 uppercase text-sm">Perusahaan</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-red-500 transition">Tentang Kami</a></li>
                        <li><a href="#" className="hover:text-red-500 transition">Redaksi</a></li>
                        <li><a href="#" className="hover:text-red-500 transition">Pedoman Media Siber</a></li>
                        <li><a href="#" className="hover:text-red-500 transition">Info Iklan</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
