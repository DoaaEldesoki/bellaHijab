"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useLang } from "@/context/LangContext";
import { Product } from "@/lib/types";

function ShopContent() {
  const { t } = useLang();
  const params = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<string>(params.get("category") || "All");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts);
  }, []);

  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = category === "All" ? products : products.filter((p) => p.category === category);

  return (
    <>
      <Navbar />
      <div className="px-[6%] pt-14 pb-8 text-center">
        <span className="eyebrow block mb-2">{t("Shop", "المتجر")}</span>
        <h1 className="font-serif text-[36px] md:text-[46px]">{t("All Products", "كل المنتجات")}</h1>
      </div>

      <div className="flex flex-wrap justify-center gap-3 px-[6%] pb-10">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-5 py-2 text-[12px] tracking-wide uppercase border ${
              category === c ? "bg-ink text-cream border-ink" : "border-black/20 opacity-70 hover:opacity-100"
            }`}
          >
            {t(c, c)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-[6%] pb-24">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full text-center opacity-50 py-20">{t("No products in this category yet.", "لا توجد منتجات في هذا القسم بعد.")}</p>
        )}
      </div>
      <Footer />
    </>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={null}>
      <ShopContent />
    </Suspense>
  );
}
