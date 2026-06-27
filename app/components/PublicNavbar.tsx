"use client";

import Link from "next/link";
import { Search, User, Menu, CloudSun, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

export default function PublicNavbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    // Efek untuk membuat navbar sticky & mengubah style saat di-scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 150);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const categories = [
        "Nasional", "Kriminal", "Hukum", "Investigasi", "Polisi",
        "Politik", "Daerah", "Internasional", "Video", "Trending"
    ];

    return (
        <header className="w-full bg-white flex flex-col">
            {/* Top Bar */}
            <div className="bg-zinc-950 text-zinc-300 text-xs py-1.5 px-4 md:px-8 flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <span>Minggu, 28 Juni 2026</span>
                    <div className="hidden md:flex items-center space-x-1 border-l border-zinc-700 pl-4">
                        <MapPin className="w-3 h-3" />
                        <span>Jakarta</span>
                        <CloudSun className="w-3 h-3 ml-2" />
                        <span>32°C</span>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <Link href="/login" className="hover:text-white flex items-center transition">
                        <User className="w-3 h-3 mr-1" /> Login / Register
                    </Link>
                </div>
            </div>

            {/* Main Header (Logo & Ads) */}
            <div className="py-4 px-4 md:px-8 flex justify-between items-center max-w-7xl mx-auto w-full">
                <Link href="/" className="flex items-center gap-3 group">
                    {/* Badge Logo */}
                    <img
                        src="/logo.png"
                        alt="Jurnal Police Logo"
                        className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Text Branding */}
                    <div className="flex flex-col">
                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tighter text-zinc-950 leading-none">
                            JURNAL<span className="text-red-700">POLICE</span>
                        </h1>
                        <span className="text-xs font-semibold text-zinc-500 uppercase tracking-[0.2em] mt-1">
                            Fakta & Keadilan
                        </span>
                        <span className="text-[10px] text-zinc-400 tracking-wide hidden md:block">
                            Portal Berita Hukum & Kepolisian Indonesia
                        </span>
                    </div>
                </Link>

                {/* Placeholder Iklan Header */}
                <div className="hidden md:flex w-[600px] h-[90px] bg-zinc-100 border border-dashed border-zinc-300 items-center justify-center text-zinc-400 text-sm font-medium rounded-sm">
                    Top Banner Ads (728x90)
                </div>
            </div>

            {/* Sticky Navbar Kategori */}
            <nav className={`w-full bg-red-700 text-white transition-all duration-300 z-50 ${isScrolled ? "fixed top-0 shadow-lg" : "relative"}`}>
                <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center h-12">
                    <div className="hidden md:flex items-center space-x-1">
                        <Link href="/" className="px-3 py-1 bg-black text-white font-bold text-sm">HOME</Link>
                        {categories.map((cat) => (
                            <Link key={cat} href={`/kategori/${cat.toLowerCase()}`} className="px-3 py-1 text-sm font-medium hover:bg-red-800 transition">
                                {cat}
                            </Link>
                        ))}
                    </div>

                    <button className="md:hidden p-2"><Menu className="w-5 h-5" /></button>

                    <div className="flex items-center">
                        <button className="p-2 hover:bg-red-800 transition rounded-full">
                            <Search className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Breaking News Ticker */}
            <div className="bg-zinc-900 border-b-2 border-red-700 flex items-center px-4 md:px-8 py-2">
                <div className="flex items-center bg-red-700 text-white text-xs font-bold px-2 py-1 mr-3 animate-pulse">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    BREAKING NEWS
                </div>
                <div className="overflow-hidden flex-1 relative h-5">
                    <div className="absolute whitespace-nowrap text-sm text-zinc-200 animate-[marquee_15s_linear_infinite]">
                        Kapolri Resmi Membuka Satgas Khusus Pemberantasan Judi Online • Penangkapan Sindikat Narkoba Jaringan Internasional di Batam • OTT KPK Terhadap Pejabat Daerah...
                    </div>
                </div>
            </div>
        </header>
    );
}
