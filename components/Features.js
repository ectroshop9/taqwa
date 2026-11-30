const features = [
  { icon: "♨", title: "صناعة يدوية", subtitle: "بإتقان" },
  { icon: "♟", title: "مناسبة لجميع", subtitle: "الأذواق" },
  { icon: "✧", title: "تصميم عصري", subtitle: "بلمسة إسلامية" },
  { icon: "✿", title: "جودة مضمونة", subtitle: "" },
];

export default function Features() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 bg-gradient-to-l from-[#100800] via-[#261200] to-[#100800] border-b-[3px] border-gold px-4 md:px-[4%] py-3 min-h-[102px]">
      {features.map((f, i) => (
        <div
          key={i}
          className="flex flex-col items-center justify-center text-center gap-0 text-[#ffebc7] text-sm md:text-[17px] font-bold leading-snug py-2 md:py-0 border-b md:border-b-0 md:border-l border-[#b77a21] md:border-[#d98b18] last:border-0"
        >
          <span className="text-[34px] text-gold leading-tight">{f.icon}</span>
          <span>{f.title}</span>
          {f.subtitle && <span>{f.subtitle}</span>}
        </div>
      ))}
    </section>
  );
}
