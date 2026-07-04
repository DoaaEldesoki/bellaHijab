"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductImage from "@/components/ProductImage";
import { useLang } from "@/context/LangContext";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/types";
import { buildWhatsAppLink, buildProductMessage } from "@/lib/whatsapp";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { t } = useLang();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then((p) => {
        setProduct(p);
        setColor(p.colors?.[0] || "");
        setSize(p.sizes?.[0] || "");
      });
  }, [id]);

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="px-[6%] py-24 text-center opacity-50">{t("Loading…", "جارٍ التحميل…")}</div>
      </>
    );
  }

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: t(product.name, product.nameAr),
      price: product.price,
      color,
      size,
      qty,
      image: product.images[0],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const waLink = buildWhatsAppLink(
    buildProductMessage(t(product.name, product.nameAr), color, size, product.price)
  );

  return (
    <>
      <Navbar />
      <div className="px-[6%] py-4 text-xs opacity-50">
        <Link href="/shop" className="hover:opacity-100">{t("Shop", "المتجر")}</Link> / {t(product.name, product.nameAr)}
      </div>

      <div className="grid md:grid-cols-2 gap-14 px-[6%] pb-20">
        <div className="aspect-[3/4] md:sticky md:top-24 h-fit">
          <ProductImage src={product.images[0]} className="w-full h-full" />
        </div>

        <div className="max-w-[440px]">
          {product.tag && (
            <span className="inline-block bg-berry text-cream text-[10px] tracking-wider uppercase px-2.5 py-1 mb-4">
              {t(product.tag, "")}
            </span>
          )}
          <h1 className="font-serif text-[32px] mb-2">{t(product.name, product.nameAr)}</h1>
          <div className="font-serif text-berry text-2xl font-semibold mb-6">EGP {product.price}</div>
          <p className="text-sm leading-relaxed opacity-70 mb-8">
            {t(product.description, product.descriptionAr)}
          </p>

          {!product.inStock ? (
            <div className="bg-ink/5 border border-black/10 px-5 py-4 text-sm mb-6">
              {t("Currently sold out — message us to be notified when it's back.", "نفدت الكمية حاليًا — راسلينا ليصلك إشعار عند التوفر.")}
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div className="text-xs tracking-widest uppercase opacity-50 mb-3">{t("Color", "اللون")}: {color}</div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`px-4 py-2 text-[13px] border ${color === c ? "border-ink bg-ink text-cream" : "border-black/20 opacity-70 hover:opacity-100"}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <div className="text-xs tracking-widest uppercase opacity-50 mb-3">{t("Size", "المقاس")}: {size}</div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`w-11 h-11 text-[13px] border ${size === s ? "border-ink bg-ink text-cream" : "border-black/20 opacity-70 hover:opacity-100"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <div className="text-xs tracking-widest uppercase opacity-50 mb-3">{t("Quantity", "الكمية")}</div>
                <div className="flex items-center gap-4 border border-black/20 w-fit">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-10">−</button>
                  <span className="w-6 text-center">{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} className="w-10 h-10">+</button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-ink text-cream py-4 text-[13px] tracking-widest uppercase mb-3 hover:opacity-90 transition-opacity"
              >
                {added ? t("Added ✓", "تمت الإضافة ✓") : t("Add to Cart", "أضيفي إلى السلة")}
              </button>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 text-[13px] tracking-widest uppercase"
              >
                💬 {t("Ask on WhatsApp", "اسألي عبر واتساب")}
              </a>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
