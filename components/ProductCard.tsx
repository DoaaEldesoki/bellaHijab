"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { useLang } from "@/context/LangContext";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }: { product: Product }) {
  const { t } = useLang();
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="aspect-[3/4] relative overflow-hidden mb-3.5">
        <ProductImage src={product.images[0]} className="w-full h-full" />
        {product.tag && (
          <span className="absolute top-3 left-3 bg-berry text-cream text-[10px] tracking-wider uppercase px-2.5 py-1">
            {t(product.tag, product.tag === "New" ? "جديد" : product.tag === "Best Seller" ? "الأكثر مبيعًا" : product.tag)}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute inset-0 bg-ink/50 flex items-center justify-center text-cream text-xs tracking-widest uppercase">
            {t("Sold Out", "نفدت الكمية")}
          </span>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-ink text-cream text-center py-3 text-[11px] tracking-widest uppercase translate-y-full group-hover:translate-y-0 transition-transform">
          {t("View Product", "عرض المنتج")}
        </div>
      </div>
      <div className="text-[15px] mb-1">{t(product.name, product.nameAr)}</div>
      <div className="font-serif text-berry font-semibold text-sm">EGP {product.price}</div>
      <div className="text-[11px] opacity-55 mt-1">
        {product.colors.length} {t("colors", "ألوان")} · {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}
      </div>
    </Link>
  );
}
