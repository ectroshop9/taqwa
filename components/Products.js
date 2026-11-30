"use client";

import Image from "next/image";
import { products } from "@/data/products";

export default function Products({ onOrder }) {
  return (
    <section id="products" className="bg-gradient-to-br from-[#ffe7c6] to-[#f7d3a2] text-[#1b0e04] px-3 md:px-[max(24px,calc((100%-1200px)/2))] py-6">
      <h2 className="flex items-center justify-center gap-5 text-center mb-3 text-[23px] md:text-[29px] text-[#211006] font-black before:content-['✥'] before:text-[#9d5a0b] after:content-['✥'] after:text-[#9d5a0b]">
        منتجاتنا المميزة
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-4">
        {products.map((product) => (
          <article
            key={product.id}
            className="overflow-hidden rounded-[18px] bg-gradient-to-b from-[#fff0d8] to-[#f3c98e] shadow-md shadow-[#6d390d35] border border-[#e4b77b] text-center text-[#1b0d02]"
          >
            <div className="relative w-full h-[145px] md:h-[195px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <h3 className="text-[13px] md:text-base mx-1 mt-1.5 mb-1">{product.name}</h3>
            <p className="text-[#4c2608] text-xs md:text-sm font-bold mb-1">
              {product.price.toLocaleString("ar-DZ")} دج
            </p>
            <button
              onClick={() => onOrder(product)}
              className="border-0 rounded-full px-3 md:px-6 py-2 mb-2.5 text-[13px] md:text-[15px] bg-gradient-to-b from-[#ffcf62] to-[#e68b00] text-[#1a0c00] font-black shadow shadow-black/40 hover:brightness-110"
            >
              اطلب الآن　❮
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
