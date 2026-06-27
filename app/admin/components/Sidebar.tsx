"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    FileText,
    Users,
    Settings,
    BarChart3,
    ShieldAlert
} from "lucide-react";

export default function Sidebar() {
    const pathname = usePathname();

    const menuItems = [
        { name: "Dashboard", icon: LayoutDashboard, path: "/admin" },
        { name: "Artikel", icon: FileText, path: "/admin/articles" },
        { name: "Kategori", icon: BarChart3, path: "/admin/categories" },
        { name: "Pengguna", icon: Users, path: "/admin/users" },
        { name: "Pengaturan", icon: Settings, path: "/admin/settings" },
    ];

    return (
        <aside className="w-64 bg-zinc-950 text-white flex flex-col h-screen fixed border-r border-zinc-800">
            <div className="h-16 flex items-center px-6 border-b border-zinc-800">
                <ShieldAlert className="w-6 h-6 text-red-600 mr-2" />
                <span className="text-xl font-bold tracking-wider">JURNAL <span className="text-red-600">POLICE</span></span>
            </div>

            <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                <p className="px-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Menu Utama
                </p>
                {menuItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link key={item.name} href={item.path}>
                            <div className={`flex items-center px-3 py-2.5 rounded-lg transition-colors ${isActive
                                    ? "bg-red-700 text-white"
                                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                                }`}>
                                <item.icon className="w-5 h-5 mr-3" />
                                <span className="font-medium text-sm">{item.name}</span>
                            </div>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}