import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[455px] grid md:grid-cols-[52%_48%] grid-cols-1 bg-[radial-gradient(ellipse_at_78%_50%,#4b2609,#160900_68%)] border-b-[3px] border-gold relative overflow-hidden"
    >
      <div className="islamic-ornament absolute w-[125px] h-[125px] -top-9 -right-6 opacity-80 pointer-events-none" />
      <div className="islamic-ornament absolute w-[125px] h-[125px] -bottom-11 -left-7 opacity-80 pointer-events-none" />

      <div className="relative min-h-[320px] md:min-h-[455px] order-2 md:order-1">
        <Image
          src="/assets/hero.jpg"
          alt="مبخرة المسجد في ديكور فاخر"
          fill
          priority
          className="object-cover object-left"
          sizes="(max-width: 768px) 100vw, 52vw"
        />
      </div>

      <div className="flex flex-col items-center justify-center text-center px-4 md:px-9 py-8 md:py-9 relative z-10 order-1 md:order-2">
        <div className="text-[65px] md:text-[88px] leading-none text-gold drop-shadow-[0_0_16px_#d77a08]">☾</div>
        <h1 className="text-[40px] md:text-[clamp(36px,4vw,58px)] leading-tight text-[#ffb42d] mt-2.5 drop-shadow-[0_3px_3px_#5a2700]">
          ديكورات التقوى
        </h1>
        <h2 className="text-[25px] md:text-[30px] text-[#ffdb8d] mb-3">مبخرة المسجد</h2>
        <p className="text-base md:text-[19px] text-[#ffedcf] mb-5">
          لمسة إسلامية تضفي جمالاً على منزلك
        </p>
        <a
          href="#products"
          className="border-0 rounded-full px-8 py-3 bg-gradient-to-b from-[#ffcf62] to-[#e68b00] text-[#1a0c00] font-black shadow-lg shadow-black/40 hover:brightness-110 hover:-translate-y-0.5 transition"
        >
          ❮　اكتشف منتجاتنا
        </a>
      </div>
    </section>
  );
}
