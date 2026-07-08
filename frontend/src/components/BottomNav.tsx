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
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-200 pb-safe"
    >
      <div className="px-0 py-2 flex items-center justify-around">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-center p-3 transition-colors duration-150"
              style={{
                color: isActive ? '#000000' : '#65676b',
              }}
            >
              <Icon strokeWidth={isActive ? 2.5 : 2} size={24} />
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}
