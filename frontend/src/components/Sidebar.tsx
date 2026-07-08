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
    <div className="hidden md:flex flex-col w-64 h-screen fixed top-0 left-0 p-0 z-50" style={{background: 'linear-gradient(180deg, #e8e8e8 0%, #d0d0d0 100%)', borderRight: '3px solid #999999'}}>
      {/* Header */}
      <div className="p-4 border-b-2 border-gray-400" style={{borderBottom: '3px solid #999999'}}>
        <h1 className="text-2xl font-bold tracking-tight" style={{color: '#000080', fontFamily: 'Georgia, serif', textShadow: '2px 2px 0px rgba(0, 255, 0, 0.2)'}}>
          ✈️ DD <span style={{color: '#ff1493'}}>Social</span>
        </h1>
        <p style={{color: '#666666', fontSize: '12px', marginTop: '4px'}}>Est. 2006</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-2 overflow-y-auto">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-3 py-2 rounded transition-all duration-100"
              style={{
                background: isActive ? '#0066cc' : 'transparent',
                color: isActive ? 'white' : '#000000',
                border: isActive ? '2px solid #004488' : '1px solid transparent',
                fontWeight: isActive ? 'bold' : 'normal',
              }}
            >
              <Icon strokeWidth={isActive ? 2.5 : 2} size={20} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t-2" style={{borderTop: '3px solid #999999', background: 'linear-gradient(180deg, #d0d0d0 0%, #b8b8b8 100%)'}}>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2 w-full rounded font-bold transition-all duration-100"
          style={{
            background: 'linear-gradient(180deg, #ff6666 0%, #ff0000 100%)',
            color: 'white',
            border: '2px solid #990000',
            cursor: 'pointer',
          }}
        >
          <LogOut size={18} />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
}
