"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "How we work", href: "/solutions" },
  { name: "Products", href: "/products" },
  { name: "Blogs", href: "/blogs" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3">
      <div
        className={`mx-auto max-w-[1200px] rounded-2xl border transition-all duration-300 backdrop-blur-xl ${
          scrolled || isOpen
            ? "bg-white/80 dark:bg-[#0d1117]/75 border-[#1e2530]/10 dark:border-white/10 shadow-[0_8px_30px_-12px_rgba(30,37,48,0.18)] dark:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
            : "bg-white/50 dark:bg-white/[0.03] border-transparent dark:border-white/5"
        }`}
      >
        <div className="flex items-center justify-between h-14 px-3 sm:px-4">
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="AIRACODE home">
            <Image
              src="/logo-icon.png"
              alt=""
              width={32}
              height={32}
              className="w-8 h-8 object-contain select-none transition-transform duration-300 group-hover:rotate-6"
              priority
              unoptimized
            />
            <span className="text-lg font-bold tracking-tight text-[#1e2530] dark:text-[#f3f4f6]">
              AIRA<span className="text-glow-ink">CODE</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-[#1e2530] dark:text-white"
                    : "text-[#4b5563] dark:text-[#9ca3af] hover:text-[#1e2530] dark:hover:text-white"
                }`}
              >
                {link.name}
                {isActive(link.href) && (
                  <span className="absolute left-1/2 -translate-x-1/2 bottom-0.5 w-1 h-1 rounded-full bg-[#cf3d1d] dark:bg-[#ff7a5c]" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/contact" className="hidden sm:inline-flex clay-btn clay-btn-coral px-4 py-2 text-sm">
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-[#1e2530] dark:text-[#f3f4f6] hover:bg-[#1e2530]/5 dark:hover:bg-white/5 cursor-pointer"
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <nav className="lg:hidden border-t border-[#1e2530]/10 dark:border-white/10 p-3 flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-base font-medium ${
                  isActive(link.href)
                    ? "bg-[#cf3d1d]/10 text-[#cf3d1d] dark:text-[#ff7a5c]"
                    : "text-[#4b5563] dark:text-[#9ca3af] hover:bg-[#1e2530]/5 dark:hover:bg-white/5"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setIsOpen(false)} className="sm:hidden mt-2 clay-btn clay-btn-coral py-3 text-sm">
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
