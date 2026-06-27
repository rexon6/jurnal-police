"use client";

import { Bell, Search, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-6 sticky top-0 z-10">
      {/* Search */}
      <div className="flex items-center gap-2 bg-zinc-100 rounded-lg px-3 py-2 w-72">
        <Search className="w-4 h-4 text-zinc-400" />
        <input
          type="text"
          placeholder="Cari artikel, pengguna..."
          className="bg-transparent text-sm text-zinc-700 outline-none w-full placeholder:text-zinc-400"
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg hover:bg-zinc-100 transition-colors">
          <Bell className="w-5 h-5 text-zinc-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full"></span>
        </button>
        <div className="flex items-center gap-2 cursor-pointer hover:bg-zinc-100 rounded-lg px-2 py-1 transition-colors">
          <UserCircle className="w-7 h-7 text-zinc-500" />
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-zinc-800 leading-none">Admin</p>
            <p className="text-xs text-zinc-400 mt-0.5">Jurnal Police</p>
          </div>
        </div>
      </div>
    </header>
  );
}
