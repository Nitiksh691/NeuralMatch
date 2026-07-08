"use client";

import { Home, Search, PlusSquare, Heart, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function BottomNav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const diff = latest - lastY;
    if (diff > 10 && latest > 50) {
      setHidden(true); // scrolling down
    } else if (diff < -10) {
      setHidden(false); // scrolling up
    }
    setLastY(latest);
  });

  const links = [
    { href: "/feed", icon: Home, label: "Home" },
    { href: "/search", icon: Search, label: "Search" },
    { href: "/upload", icon: PlusSquare, label: "Create" },
    { href: "/dating", icon: Heart, label: "Dating" },
    { href: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <motion.div
      variants={{
        visible: { y: 0 },
        hidden: { y: "150%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden pt-2 pb-safe"
      style={{background: 'linear-gradient(to top, rgba(0,0,0,0.1), transparent)'}}
    >
      <div className="px-3 py-2 flex items-center justify-between" style={{background: 'linear-gradient(180deg, #dfdfdf 0%, #c0c0c0 100%)', borderTop: '3px solid #999999', borderBottom: '1px solid white'}}>
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex flex-col items-center gap-1 px-2 py-1 rounded transition-all duration-100"
              style={{
                background: isActive ? '#0066cc' : 'transparent',
                color: isActive ? 'white' : '#000000',
                border: isActive ? '2px solid #004488' : '1px solid transparent',
              }}
            >
              <Icon strokeWidth={isActive ? 2.5 : 2} size={20} />
              <span className="text-[10px] font-medium">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}
