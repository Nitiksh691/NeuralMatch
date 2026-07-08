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
    <div className="hidden md:flex flex-col w-64 h-screen fixed top-0 left-0 border-r border-gray-200 z-50 bg-white">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-3xl font-light tracking-tighter" style={{fontStyle: 'italic', letterSpacing: '-2px'}}>
          DD
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-3 overflow-y-auto">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-4 px-4 py-3 rounded-lg transition-colors duration-150"
              style={{
                background: isActive ? '#f0f0f0' : 'transparent',
                color: isActive ? '#000000' : '#65676b',
                fontWeight: isActive ? '600' : '500',
              }}
            >
              <Icon strokeWidth={isActive ? 2.5 : 2} size={24} />
              <span style={{fontSize: '15px'}}>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200">
        <button
          onClick={logout}
          className="flex items-center gap-4 px-4 py-3 w-full rounded-lg font-medium transition-colors duration-150"
          style={{
            background: 'transparent',
            color: '#e1306c',
            border: 'none',
            cursor: 'pointer',
            fontSize: '15px',
          }}
        >
          <LogOut size={24} />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
}
