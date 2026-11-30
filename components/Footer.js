const links = [
  { href: "#home", label: "الرئيسية" },
  { href: "#products", label: "منتجاتنا" },
  { href: "#reviews", label: "آراء العملاء" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="min-h-[125px] bg-gradient-to-l from-[#100700] to-[#1d0d00] border-t-[3px] border-[#c27a15] grid grid-cols-1 md:grid-cols-[1fr_1fr_1.4fr] items-center px-3 md:px-[5%] py-4 gap-3 md:gap-5 relative overflow-hidden"
    >
      <div className="text-[45px] text-gold text-center hidden md:block">🕌</div>

      <div className="text-center md:border-l-2 md:border-[#a66b1a] pb-3 md:pb-0 border-b md:border-b-0 border-[#a66b1a]">
        <strong className="block text-[#ffb52d] text-2xl">ديكورات التقوى</strong>
        <span className="text-base md:text-[19px] font-bold">... لأن بيتك يستحق الأفضل</span>
      </div>

      <div className="flex justify-center gap-3.5 flex-wrap text-xs md:text-sm text-[#ffe6bd]">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="border-l border-[#a66b1a] pl-3 last:border-l-0"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="absolute -bottom-16 -right-4 w-40 h-[150px] border-[12px] border-dotted border-[#c27a15] rotate-[35deg] opacity-55 pointer-events-none" />
    </footer>
  );
}
