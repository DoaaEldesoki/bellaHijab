"use client";

import { useLang } from "@/context/LangContext";
import { INSTAGRAM_URL, FACEBOOK_URL } from "./Navbar";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="px-[6%] pt-12 pb-8 border-t border-black/10 flex flex-wrap justify-between items-start gap-10">
      <div>
        <div className="font-serif text-xl mb-2">
          HIJA <b className="text-berry font-semibold">BELLA</b>
        </div>
        <p className="text-xs opacity-50 max-w-[220px]">
          {t("Fashion boutique by Salsabil & Ebrahim — Cairo, Egypt", "بوتيك أزياء بواسطة سلسبيل وإبراهيم — القاهرة، مصر")}
        </p>
      </div>
      <div>
        <h4 className="text-xs tracking-widest uppercase opacity-50 mb-3">{t("Shop", "المتجر")}</h4>
        <a href="/shop" className="block text-sm opacity-75 mb-2 hover:opacity-100">{t("All Products", "كل المنتجات")}</a>
        <a href="/cart" className="block text-sm opacity-75 mb-2 hover:opacity-100">{t("Cart", "السلة")}</a>
      </div>
      <div>
        <h4 className="text-xs tracking-widest uppercase opacity-50 mb-3">{t("Connect", "تواصل")}</h4>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="block text-sm opacity-75 mb-2 hover:opacity-100">Instagram · 145K</a>
        <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="block text-sm opacity-75 mb-2 hover:opacity-100">Facebook</a>
      </div>
    </footer>
  );
}
