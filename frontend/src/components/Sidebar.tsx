"use client";

import { Home, Search, PlusSquare, Heart, User, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function Sidebar() {
  const pathname = usePathname();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  const links = [
    { href: "/feed", icon: Home, label: "Home" },
    { href: "/search", icon: Search, label: "Search" },
    { href: "/upload", icon: PlusSquare, label: "Create" },
    { href: "/dating", icon: Heart, label: "Dating" },
    { href: "/profile", icon: User, label: "Profile" },
  ];

  if (!user) return null; // Only show when logged in

  return (
    <div className="hidden md:flex flex-col w-64 h-screen fixed top-0 left-0 bg-[#121212] p-6 z-50">
      <div className="mb-10 px-2">
        <h1 className="text-3xl font-black text-white tracking-tight">
          DD <span className="text-blue-500">Social</span>
        </h1>
      </div>

      <nav className="flex-1 space-y-4">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-4 px-3 py-2 rounded-lg transition-colors duration-200 ${
                isActive
                  ? "text-white font-bold"
                  : "text-[#b3b3b3] font-semibold hover:text-white"
              }`}
            >
              <Icon strokeWidth={isActive ? 2.5 : 2} size={24} className={isActive ? "text-blue-500" : ""} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto">
        <button
          onClick={logout}
          className="flex items-center gap-4 px-3 py-2 w-full text-left text-[#b3b3b3] hover:text-white font-semibold transition-colors"
        >
          <LogOut size={24} />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
}
