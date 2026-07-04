"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/context/LangContext";
import { useCart } from "@/context/CartContext";

export const INSTAGRAM_URL = "https://www.instagram.com/hijabella_eg";
export const FACEBOOK_URL = "https://www.facebook.com/hijabella_eg"; // TODO: confirm exact Facebook page URL

export default function Navbar() {
  const { t, lang, toggle } = useLang();
  const { count } = useCart();

  return (
    <nav className="flex items-center justify-between px-[6%] py-5 border-b border-black/10 sticky top-0 bg-cream/95 backdrop-blur z-20">
      <Link href="/" className="flex items-center gap-2.5">
        <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
          <Image src="/images/logo (1).jpeg" alt="Hijabella" fill className="object-cover" />
        </div>
        <span className="font-serif text-xl tracking-wide">
          HIJA <b className="text-berry font-semibold">BELLA</b>
        </span>
      </Link>

      <div className="hidden md:flex gap-9 text-[13px] tracking-wide">
        <Link href="/shop" className="opacity-75 hover:opacity-100">{t("Shop", "المتجر")}</Link>
        <Link href="/shop?category=Dresses" className="opacity-75 hover:opacity-100">{t("Dresses", "فساتين")}</Link>
        <Link href="/shop?category=Abayas" className="opacity-75 hover:opacity-100">{t("Abayas", "عبايات")}</Link>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="opacity-75 hover:opacity-100">Instagram</a>
        <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="opacity-75 hover:opacity-100">Facebook</a>
      </div>

      <div className="flex items-center gap-5">
        <button onClick={toggle} className="text-xs tracking-widest uppercase border-b border-ink pb-0.5">
          {lang === "en" ? "AR" : "EN"}
        </button>
        <Link href="/cart" className="relative text-lg">
          🛍️
          {count > 0 && (
            <span className="absolute -top-2 -right-2.5 bg-berry text-cream text-[9px] w-[15px] h-[15px] rounded-full flex items-center justify-center">
              {count}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
