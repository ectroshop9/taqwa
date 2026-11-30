"use client";

import { useState, useEffect } from "react";

export default function OrderModal({ isOpen, product, onClose }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    wilaya: "",
    address: "",
    quantity: 1,
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setSubmitted(false);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order:", { ...form, product: product?.name, payment: "cod" });
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 z-30 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-[#ffebd0] text-[#211006] p-6 rounded-[18px] w-full max-w-md relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute left-3 top-2 text-2xl font-bold"
          aria-label="إغلاق"
        >
          ×
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="text-5xl mb-3">✅</div>
            <h3 className="text-xl font-black mb-2">تم استلام طلبك!</h3>
            <p className="text-sm leading-relaxed mb-4">
              سنتواصل معك قريباً على الرقم <b>{form.phone}</b> لتأكيد التوصيل.
            </p>
            <p className="bg-[#ffe0a3] rounded-lg px-4 py-2 font-bold text-sm inline-block">
              💵 الدفع عند الاستلام
            </p>
            <button
              onClick={onClose}
              className="block mx-auto mt-5 px-6 py-2 rounded-full bg-gradient-to-b from-[#ffcf62] to-[#e68b00] font-black"
            >
              تم
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-lg font-black mb-2">🛒 اطلب الآن — الدفع عند الاستلام</h3>
            <p className="text-sm text-[#4c2608] mb-4">
              المنتج: <b>{product?.name}</b>
              <br />
              السعر: <b>{product?.price?.toLocaleString("ar-DZ")} دج</b>
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-bold mb-1">الاسم الكامل</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2.5 border border-[#c69a5e] rounded-lg bg-white"
                  placeholder="اسمك الكامل"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">رقم الهاتف</label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3 py-2.5 border border-[#c69a5e] rounded-lg bg-white"
                  placeholder="05XXXXXXXX"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">الولاية</label>
                <input
                  required
                  value={form.wilaya}
                  onChange={(e) => setForm({ ...form, wilaya: e.target.value })}
                  className="w-full px-3 py-2.5 border border-[#c69a5e] rounded-lg bg-white"
                  placeholder="مثال: الجزائر، وهران، قسنطينة..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">العنوان الكامل</label>
                <textarea
                  required
                  rows={2}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full px-3 py-2.5 border border-[#c69a5e] rounded-lg bg-white"
                  placeholder="الحي، الشارع، رقم المنزل..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">الكمية</label>
                <input
                  required
                  type="number"
                  min="1"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 border border-[#c69a5e] rounded-lg bg-white"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">ملاحظات (اختياري)</label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-3 py-2.5 border border-[#c69a5e] rounded-lg bg-white"
                  placeholder="أي ملاحظة إضافية..."
                />
              </div>

              <p className="text-center text-sm font-bold bg-[#ffe0a3] rounded-lg px-3 py-2">
                💵 الدفع عند الاستلام — لا تدفع إلا عند استلام طلبك
              </p>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-b from-[#ffcf62] to-[#e68b00] text-[#1a0c00] font-black shadow shadow-black/40 hover:brightness-110"
              >
                تأكيد الطلب
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
