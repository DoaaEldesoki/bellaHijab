"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";
import { useLang } from "@/context/LangContext";
import { Product } from "@/lib/types";

export default function Home() {
  const { t } = useLang();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts);
  }, []);

  return (
    <>
      <Navbar />

      <section className="grid md:grid-cols-2 min-h-[85vh] items-center px-[6%] gap-10">
        <div className="max-w-[480px] py-12">
          <span className="eyebrow block mb-4">
            {t("Fashion Boutique · by Salsabil & Ebrahim", "بوتيك أزياء · بواسطة سلسبيل وإبراهيم")}
          </span>
          <h1 className="text-[42px] md:text-[64px] leading-[1.02] mb-6 font-serif font-medium">
            {t("Dressed in", "أناقة")} <em className="italic text-berry">{t("quiet", "هادئة")}</em>
            <br />
            {t("confidence.", "وثقة بالنفس.")}
          </h1>
          <p className="text-base leading-relaxed opacity-70 max-w-[400px] mb-8">
            {t(
              "Modest silhouettes, hand-picked prints, and everyday elegance — made for the woman who moves through her day with grace. Order straight to WhatsApp.",
              "قصات محتشمة، طبعات مختارة بعناية، وأناقة يومية — لكل امرأة تمر بيومها برشاقة. اطلبي مباشرة عبر واتساب."
            )}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/shop" className="bg-ink text-cream px-8 py-4 text-[13px] tracking-widest uppercase border border-ink hover:bg-transparent hover:text-ink transition-colors">
              {t("Shop the Collection", "تسوقي المجموعة")}
            </Link>
          </div>
        </div>
        <div className="relative h-[70vh] hidden md:flex items-center justify-center bg-cream-2">
          <div className="relative w-[70%] aspect-square">
            {/* slow-spinning dashed ring */}
            <div
              className="absolute inset-[-14px] rounded-full border border-dashed border-berry/40"
              style={{ animation: "ring-spin 18s linear infinite" }}
            />
            {/* second ring, counter-rotating */}
            <div
              className="absolute inset-[-28px] rounded-full border border-dotted border-gold/30"
              style={{ animation: "ring-spin 30s linear infinite reverse" }}
            />
            {/* floating image */}
            <div className="w-full h-full" style={{ animation: "float 5s ease-in-out infinite" }}>
              <ProductImage src="/images/logo (1).jpeg" className="w-full h-full rounded-full" />
            </div>
          </div>
          <div className="absolute top-[8%] left-[-6%] bg-cream px-4 py-3.5 shadow-xl text-xs">
            <span className="block font-serif text-xl text-berry">145K+</span>
            {t("followers & counting", "متابع وأكثر")}
          </div>
          <div className="absolute bottom-[10%] right-[-8%] bg-cream px-4 py-3.5 shadow-xl text-xs text-right">
            <span className="block font-serif text-xl text-berry">4.9★</span>
            {t("customer rated", "تقييم العملاء")}
          </div>
        </div>
      </section>

      <div className="flex items-center justify-center gap-4 py-10 opacity-50">
        <div className="w-20 h-px bg-ink/30" />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-8 h-8 opacity-50">
          <path d="M12 3c1.5 2 4 2 5 4s-1 4-3 4-3-2-3-4-1-4-3-4-4 2-3 4 3 4 5 4-1.5-2-1.5-4" />
        </svg>
        <div className="w-20 h-px bg-ink/30" />
      </div>

      <div className="text-center px-[6%] pb-12">
        <span className="eyebrow block mb-2">{t("New Arrivals", "وصل حديثًا")}</span>
        <h2 className="font-serif text-[32px] md:text-[42px]">{t("This Week's Edit", "مختارات هذا الأسبوع")}</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-[6%] pb-24">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="bg-ink text-cream grid md:grid-cols-2 items-center px-[6%] py-16 gap-10">
        <div>
          <span className="eyebrow block mb-4" style={{ color: "var(--gold)" }}>{t("Ordering", "الطلب")}</span>
          <h3 className="font-serif text-[30px] md:text-[38px] mb-4">
            {t("No account. No hassle.", "بدون حساب. بدون تعقيد.")}
            <br />
            {t("Just message us.", "فقط راسلينا.")}
          </h3>
          <p className="opacity-65 text-[15px] leading-relaxed max-w-[420px]">
            {t(
              "Pick your size and color, hit \"Order on WhatsApp,\" and your order lands directly in Salsabil's DMs — pre-filled and ready to confirm.",
              "اختاري المقاس واللون، اضغطي على \"اطلبي عبر واتساب\"، ويصل طلبك مباشرة لسلسبيل جاهزًا للتأكيد."
            )}
          </p>
          <Link href="/shop" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 text-[13px] tracking-wide uppercase mt-6">
            💬 {t("Start Shopping", "ابدأي التسوق")}
          </Link>
        </div>
        <div className="bg-cream text-ink p-6 max-w-[380px] md:ml-auto shadow-2xl">
          <div className="flex items-center gap-2.5 mb-4 pb-3.5 border-b border-black/10">
            <div className="w-9 h-9 rounded-full bg-berry" />
            <div>
              <div className="text-sm font-medium">Hija Bella</div>
              <div className="text-[11px] opacity-50">{t("Typically replies in minutes", "عادة ترد خلال دقائق")}</div>
            </div>
          </div>
          <div className="bg-cream-2 px-3.5 py-3 text-[13px] leading-relaxed mb-2">
            {t("Hi! I'd like to order:", "أهلاً! أريد أن أطلب:")}<br />
            🌸 Rose Petal Maxi Dress<br />
            {t("Size: M · Color: Blush · Qty: 1", "المقاس: M · اللون: وردي · الكمية: 1")}
          </div>
          <div className="bg-[#DCF8C6] px-3.5 py-3 text-[13px] leading-relaxed">
            {t("Ahlan! Confirmed 💕 that'll be ready to ship today.", "أهلاً! تم التأكيد 💕 هيبقى جاهز للشحن النهاردة.")}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
