"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductImage from "@/components/ProductImage";
import { useLang } from "@/context/LangContext";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppLink, buildOrderMessage } from "@/lib/whatsapp";

export default function CartPage() {
  const { t } = useLang();
  const { items, removeItem, updateQty, total, clearCart } = useCart();

  const waLink = buildWhatsAppLink(buildOrderMessage(items, total));

  return (
    <>
      <Navbar />
      <div className="px-[6%] pt-14 pb-8 text-center">
        <span className="eyebrow block mb-2">{t("Your Bag", "حقيبتك")}</span>
        <h1 className="font-serif text-[36px] md:text-[46px]">{t("Cart", "السلة")}</h1>
      </div>

      {items.length === 0 ? (
        <div className="px-[6%] pb-24 text-center">
          <p className="opacity-60 mb-6">{t("Your cart is empty.", "سلتك فارغة.")}</p>
          <Link href="/shop" className="inline-block bg-ink text-cream px-8 py-4 text-[13px] tracking-widest uppercase">
            {t("Start Shopping", "ابدأي التسوق")}
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-14 px-[6%] pb-24 max-w-5xl mx-auto">
          <div className="md:col-span-2 space-y-6">
            {items.map((item, i) => (
              <div key={i} className="flex gap-5 border-b border-black/10 pb-6">
                <ProductImage src={item.image || "/images/pink.jpeg"} className="w-24 h-28 shrink-0" />
                <div className="flex-1">
                  <div className="text-[15px] mb-1">{item.name}</div>
                  <div className="text-[11px] opacity-55 mb-3">
                    {t("Color", "اللون")}: {item.color} · {t("Size", "المقاس")}: {item.size}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 border border-black/20 w-fit">
                      <button onClick={() => updateQty(i, item.qty - 1)} className="w-8 h-8">−</button>
                      <span className="w-5 text-center text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(i, item.qty + 1)} className="w-8 h-8">+</button>
                    </div>
                    <button onClick={() => removeItem(i)} className="text-xs opacity-50 hover:opacity-100 underline">
                      {t("Remove", "إزالة")}
                    </button>
                  </div>
                </div>
                <div className="font-serif text-berry font-semibold">EGP {item.price * item.qty}</div>
              </div>
            ))}
            <button onClick={clearCart} className="text-xs opacity-50 hover:opacity-100 underline">
              {t("Clear cart", "إفراغ السلة")}
            </button>
          </div>

          <div className="bg-cream-2 p-7 h-fit">
            <h3 className="font-serif text-xl mb-5">{t("Order Summary", "ملخص الطلب")}</h3>
            <div className="flex justify-between text-sm mb-2 opacity-70">
              <span>{t("Subtotal", "الإجمالي الفرعي")}</span>
              <span>EGP {total}</span>
            </div>
            <div className="flex justify-between text-sm mb-5 opacity-70">
              <span>{t("Shipping", "الشحن")}</span>
              <span>{t("Confirmed via WhatsApp", "يُحدد عبر واتساب")}</span>
            </div>
            <div className="flex justify-between font-serif text-lg mb-6 pt-4 border-t border-black/10">
              <span>{t("Total", "الإجمالي")}</span>
              <span className="text-berry font-semibold">EGP {total}</span>
            </div>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 text-[13px] tracking-widest uppercase"
            >
              💬 {t("Order on WhatsApp", "اطلبي عبر واتساب")}
            </a>
            <p className="text-[11px] opacity-50 mt-4 text-center">
              {t("Your order details will be pre-filled — just hit send.", "تفاصيل طلبك ستكون جاهزة مسبقًا — فقط اضغطي إرسال.")}
            </p>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}
