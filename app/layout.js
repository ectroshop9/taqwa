import "./globals.css";

export const metadata = {
  title: "ديكورات التقوى | مبخرة المسجد",
  description: "لمسة إسلامية تضفي جمالاً على منزلك — صناعة يدوية بإتقان، تصميم عصري بلمسة إسلامية، جودة مضمونة. الدفع عند الاستلام.",
  keywords: ["ديكورات إسلامية", "مبخرة المسجد", "حامل المصحف", "مصباح الهلال", "ديكورات التقوى"],
  openGraph: {
    title: "ديكورات التقوى | مبخرة المسجد",
    description: "لمسة إسلامية تضفي جمالاً على منزلك",
    type: "website",
    locale: "ar_DZ",
  },
};

export const viewport = {
  themeColor: "#100800",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}