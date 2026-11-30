import { reviews } from "@/data/reviews";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-gradient-to-b from-[#ffe9cc] to-[#f7d5a6] px-3 md:px-[max(24px,calc((100%-1200px)/2))] py-6">
      <h2 className="flex items-center justify-center gap-5 text-center mb-3 text-[23px] md:text-[29px] text-[#211006] font-black before:content-['✥'] before:text-[#9d5a0b] after:content-['✥'] after:text-[#9d5a0b]">
        آراء عملائنا
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-[#ffedda] border border-[#e3bd8b] rounded-[18px] px-3 md:px-4 py-2.5 md:py-3 flex items-center gap-3 shadow shadow-[#6e3d1420] text-[#211006]"
          >
            <div className="w-[52px] h-[52px] md:w-[62px] md:h-[62px] flex-shrink-0 rounded-full bg-gradient-to-br from-[#e8c49a] to-[#b67b43] grid place-items-center text-[28px]">
              {review.avatar}
            </div>
            <div className="flex-1 text-center">
              <p className="font-bold mb-1 text-[13px] md:text-sm">{review.comment}</p>
              <div className="text-[#f0a000] text-lg md:text-[21px] tracking-wider leading-tight">
                {"★".repeat(review.rating)}
              </div>
              <b className="text-[13px] md:text-sm">{review.name}</b>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
