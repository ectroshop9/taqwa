"use client";

import { useState } from "react";

const links = [
  { href: "#home", label: "الرئيسية" },
  { href: "#products", label: "منتجاتنا" },
  { href: "#reviews", label: "آراء العملاء" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="goldline" />
      <header className="h-[76px] bg-gradient-to-b from-[#0b0500] to-[#1b0c00] border-b-2 border-gold relative z-10">
        <div className="h-full max-w-[1240px] mx-auto px-7 flex items-center justify-between gap-4">
          <a
            href="#home"
            className="h-[78px] min-w-[255px] self-start relative z-20 bg-gradient-to-br from-[#050200] to-[#1a0b00] rounded-b-[38px] border-b-2 border-gold flex flex-col items-center justify-center text-gold-light font-black shadow-lg shadow-black/50"
          >
            <span className="text-[28px] leading-tight drop-shadow-[0_0_8px_#f6a21d]">☾ 🕌</span>
            <strong className="text-[25px] leading-tight">ديكورات التقوى</strong>
            <small className="text-[12px] text-[#ffe6bb]">مبخرة المسجد</small>
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden border border-gold text-gold-light rounded-lg px-3 py-1.5"
            aria-label="فتح القائمة"
          >
            ☰
          </button>

          <nav
            className={`
              ${open ? "flex" : "hidden"} md:flex
              absolute md:static top-[67px] right-2.5 left-2.5 md:top-auto md:right-auto md:left-auto
              bg-[#1b0d02] md:bg-transparent
              border md:border-0 border-[#a96a13] rounded-xl md:rounded-none
              p-4 md:p-0
              flex-col md:flex-row items-center gap-4 md:gap-8
              font-bold text-sm z-20
            `}
          >
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={
                  i === 0
                    ? "bg-gradient-to-b from-[#ffdc8a] to-[#e89408] text-[#211000] px-5 py-2.5 rounded-full whitespace-nowrap"
                    : "hover:text-gold-light whitespace-nowrap"
                }
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
