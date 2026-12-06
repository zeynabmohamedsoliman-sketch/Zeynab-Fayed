"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");

  const links = isArabic
    ? [
        { label: "الخدمات", href: "/ar/services" },
        { label: "الحلول", href: "/ar/solutions" },
        { label: "المدونة", href: "/ar/blog" },
        { label: "من نحن", href: "/ar/about" },
        { label: "تواصل معنا", href: "/ar/contact" },
      ]
    : [
        { label: "Services", href: "/services" },
        { label: "Solutions", href: "/solutions" },
        { label: "Blog", href: "/blog" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ];

  const getLanguageHref = () => {
    if (isArabic) {
      const englishPath = pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
      if (englishPath.startsWith("/blog/")) return "/blog";
      return englishPath;
    }

    if (pathname.startsWith("/blog/")) return "/ar/blog";
    return pathname === "/" ? "/ar" : `/ar${pathname}`;
  };

  return (
    <header
      dir={isArabic ? "rtl" : "ltr"}
      className="relative z-50 mx-auto max-w-7xl px-6 py-7"
    >
      <div className="flex items-center justify-between gap-4">
        <Link
          href={isArabic ? "/ar" : "/"}
          className="text-2xl font-bold tracking-tight"
        >
          MAETHOR<span className="text-[#B6D83C]">.</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href={getLanguageHref()}
            className="rounded-full border border-[#20221F]/15 px-4 py-2 text-sm transition hover:border-[#8DAA22] hover:text-[#8DAA22]"
            lang={isArabic ? "en" : "ar"}
          >
            {isArabic ? "English" : "العربية"}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="text-2xl md:hidden"
          >
            {menuOpen ? "×" : "≡"}
          </button>
        </div>
      </div>

      <nav className="mt-6 hidden w-full items-center justify-center gap-6 overflow-x-auto border-y border-[#20221F]/10 py-4 text-sm md:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="shrink-0 transition hover:text-[#8DAA22]"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {menuOpen && (
        <nav className="absolute left-6 right-6 top-full mt-2 flex flex-col gap-5 rounded-2xl border border-[#20221F]/10 bg-[#F7F7F2] p-6 text-sm shadow-lg md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[#8DAA22]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
