"use client";

import { useEffect, useState } from "react";
import { Product, Order } from "@/lib/types";

const ADMIN_PASSWORD = "hijabella2026"; // TODO: replace with a real password before going live

const emptyProduct: Product = {
  id: "",
  name: "",
  nameAr: "",
  price: 0,
  category: "",
  categoryAr: "",
  colors: [],
  sizes: [],
  description: "",
  descriptionAr: "",
  images: ["from-stone-200 to-stone-400"],
  tag: "",
  inStock: true,
};

type Tab = "overview" | "products" | "orders";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pwInput, setPwInput] = useState("");
  const [tab, setTab] = useState<Tab>("overview");

  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [colorsStr, setColorsStr] = useState("");
  const [sizesStr, setSizesStr] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (authed) {
      refreshProducts();
      refreshOrders();
    }
  }, [authed]);

  const refreshProducts = () => fetch("/api/products").then((r) => r.json()).then(setProducts);
  const refreshOrders = () => fetch("/api/orders").then((r) => r.json()).then(setOrders);

  const login = () => {
    if (pwInput === ADMIN_PASSWORD) setAuthed(true);
    else alert("Incorrect password");
  };

  const startEdit = (p: Product) => {
    setEditing(p);
    setColorsStr(p.colors.join(", "));
    setSizesStr(p.sizes.join(", "));
  };

  const startNew = () => {
    setEditing({ ...emptyProduct });
    setColorsStr("");
    setSizesStr("");
  };

  const save = async () => {
    if (!editing) return;
    setSaving(true);
    const payload: Product = {
      ...editing,
      colors: colorsStr.split(",").map((s) => s.trim()).filter(Boolean),
      sizes: sizesStr.split(",").map((s) => s.trim()).filter(Boolean),
    };
    const method = editing.id ? "PUT" : "POST";
    const url = editing.id ? `/api/products/${editing.id}` : "/api/products";
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    setEditing(null);
    refreshProducts();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    refreshProducts();
  };

  const handlePhotoUpload = async (file: File) => {
    if (!editing) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    setUploading(false);
    if (data.path) {
      setEditing({ ...editing, images: [data.path] });
    }
  };

  const setOrderStatus = async (id: string, status: Order["status"]) => {
    await fetch(`/api/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    refreshOrders();
  };

  // --- stats for overview ---
  const inStockCount = products.filter((p) => p.inStock).length;
  const soldOutCount = products.length - inStockCount;
  const catalogValue = products.reduce((sum, p) => sum + p.price, 0);
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const ordersThisWeek = orders.filter((o) => new Date(o.createdAt).getTime() > weekAgo);
  const revenueThisWeek = ordersThisWeek.reduce((sum, o) => sum + o.total, 0);
  const productCounts: Record<string, number> = {};
  orders.forEach((o) => o.items.forEach((i) => { productCounts[i.name] = (productCounts[i.name] || 0) + i.qty; }));
  const bestSeller = Object.entries(productCounts).sort((a, b) => b[1] - a[1])[0];

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-6">
        <div className="max-w-sm w-full">
          <h1 className="font-serif text-3xl mb-2 text-center">Hija Bella Dashboard</h1>
          <p className="text-sm opacity-60 text-center mb-6">Enter the admin password to continue.</p>
          <input
            type="password"
            value={pwInput}
            onChange={(e) => setPwInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
            placeholder="Password"
            className="w-full border border-black/20 px-4 py-3 mb-3 bg-white"
          />
          <button onClick={login} className="w-full bg-ink text-cream py-3 text-sm tracking-widest uppercase">
            Enter
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream px-6 md:px-[6%] py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl">Hija Bella Dashboard</h1>
        {tab === "products" && (
          <button onClick={startNew} className="bg-ink text-cream px-6 py-3 text-xs tracking-widest uppercase">
            + Add Product
          </button>
        )}
      </div>

      <div className="flex gap-2 mb-8 border-b border-black/10">
        {(["overview", "products", "orders"] as Tab[]).map((tKey) => (
          <button
            key={tKey}
            onClick={() => setTab(tKey)}
            className={`px-5 py-3 text-xs tracking-widest uppercase border-b-2 -mb-px ${
              tab === tKey ? "border-berry text-berry" : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            {tKey}
            {tKey === "orders" && pendingOrders > 0 && (
              <span className="ml-2 bg-berry text-cream text-[10px] rounded-full px-1.5 py-0.5">{pendingOrders}</span>
            )}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {tab === "overview" && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Products in stock" value={inStockCount} />
          <StatCard label="Sold out" value={soldOutCount} />
          <StatCard label="Catalog value" value={`EGP ${catalogValue}`} />
          <StatCard label="Pending orders" value={pendingOrders} highlight={pendingOrders > 0} />
          <StatCard label="Orders this week" value={ordersThisWeek.length} />
          <StatCard label="Revenue this week" value={`EGP ${revenueThisWeek}`} />
          <StatCard label="Total orders logged" value={orders.length} />
          <StatCard label="Best seller" value={bestSeller ? bestSeller[0] : "—"} small />
        </div>
      )}

      {/* PRODUCTS */}
      {tab === "products" && (
        <div className="grid gap-3">
          {products.map((p) => (
            <div key={p.id} className="flex items-center justify-between bg-white border border-black/10 px-5 py-4">
              <div>
                <div className="font-medium text-sm">{p.name} {!p.inStock && <span className="text-berry text-xs">(Sold Out)</span>}</div>
                <div className="text-xs opacity-50">{p.category} · EGP {p.price} · {p.colors.length} colors · {p.sizes.join("/")}</div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => startEdit(p)} className="text-xs underline opacity-70 hover:opacity-100">Edit</button>
                <button onClick={() => remove(p.id)} className="text-xs underline text-berry opacity-70 hover:opacity-100">Delete</button>
              </div>
            </div>
          ))}
          {products.length === 0 && <p className="opacity-50 text-sm">No products yet.</p>}
        </div>
      )}

      {/* ORDERS */}
      {tab === "orders" && (
        <div className="grid gap-3">
          {orders.map((o) => (
            <div key={o.id} className="bg-white border border-black/10 px-5 py-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs opacity-50">{new Date(o.createdAt).toLocaleString()}</div>
                <select
                  value={o.status}
                  onChange={(e) => setOrderStatus(o.id, e.target.value as Order["status"])}
                  className={`text-xs px-2 py-1 border ${
                    o.status === "Pending" ? "border-berry text-berry" : "border-black/20 opacity-70"
                  }`}
                >
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Shipped</option>
                  <option>Cancelled</option>
                </select>
              </div>
              <div className="text-sm space-y-1 mb-2">
                {o.items.map((i, idx) => (
                  <div key={idx} className="opacity-80">
                    {i.qty}× {i.name} — {i.color}, {i.size}
                  </div>
                ))}
              </div>
              <div className="font-serif text-berry font-semibold">EGP {o.total}</div>
            </div>
          ))}
          {orders.length === 0 && (
            <p className="opacity-50 text-sm">
              No orders logged yet. Orders appear here automatically when a customer clicks &quot;Order on WhatsApp&quot; from the cart.
            </p>
          )}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-6 z-50 overflow-y-auto">
          <div className="bg-white max-w-xl w-full p-7 my-10">
            <h2 className="font-serif text-2xl mb-5">{editing.id ? "Edit Product" : "New Product"}</h2>
            <div className="grid gap-3">
              <div>
                <label className="block text-xs opacity-50 mb-1.5">Photo</label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-24 bg-cream-2 overflow-hidden">
                    {editing.images[0]?.startsWith("/") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={editing.images[0]} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${editing.images[0]}`} />
                    )}
                  </div>
                  <label className="text-xs border border-black/20 px-4 py-2.5 cursor-pointer hover:bg-cream-2">
                    {uploading ? "Uploading…" : "Choose Photo"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handlePhotoUpload(e.target.files[0])}
                    />
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Name (EN)" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="border border-black/20 px-3 py-2 text-sm" />
                <input placeholder="Name (AR)" dir="rtl" value={editing.nameAr} onChange={(e) => setEditing({ ...editing, nameAr: e.target.value })} className="border border-black/20 px-3 py-2 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Category (EN)" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="border border-black/20 px-3 py-2 text-sm" />
                <input placeholder="Category (AR)" dir="rtl" value={editing.categoryAr} onChange={(e) => setEditing({ ...editing, categoryAr: e.target.value })} className="border border-black/20 px-3 py-2 text-sm" />
              </div>
              <input type="number" placeholder="Price (EGP)" value={editing.price} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} className="border border-black/20 px-3 py-2 text-sm" />
              <input placeholder="Colors, comma separated (e.g. Blush, Ivory, Black)" value={colorsStr} onChange={(e) => setColorsStr(e.target.value)} className="border border-black/20 px-3 py-2 text-sm" />
              <input placeholder="Sizes, comma separated (e.g. S, M, L, XL)" value={sizesStr} onChange={(e) => setSizesStr(e.target.value)} className="border border-black/20 px-3 py-2 text-sm" />
              <textarea placeholder="Description (EN)" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className="border border-black/20 px-3 py-2 text-sm" rows={2} />
              <textarea placeholder="Description (AR)" dir="rtl" value={editing.descriptionAr} onChange={(e) => setEditing({ ...editing, descriptionAr: e.target.value })} className="border border-black/20 px-3 py-2 text-sm" rows={2} />
              <div className="grid grid-cols-2 gap-3 items-center">
                <select value={editing.tag || ""} onChange={(e) => setEditing({ ...editing, tag: e.target.value as Product["tag"] })} className="border border-black/20 px-3 py-2 text-sm">
                  <option value="">No tag</option>
                  <option value="New">New</option>
                  <option value="Best Seller">Best Seller</option>
                </select>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={editing.inStock} onChange={(e) => setEditing({ ...editing, inStock: e.target.checked })} />
                  In stock
                </label>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={save} disabled={saving} className="bg-ink text-cream px-6 py-3 text-xs tracking-widest uppercase">
                {saving ? "Saving…" : "Save"}
              </button>
              <button onClick={() => setEditing(null)} className="px-6 py-3 text-xs tracking-widest uppercase border border-black/20">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  highlight,
  small,
}: {
  label: string;
  value: string | number;
  highlight?: boolean;
  small?: boolean;
}) {
  return (
    <div className={`bg-white border px-5 py-5 ${highlight ? "border-berry" : "border-black/10"}`}>
      <div className="text-[11px] tracking-wide uppercase opacity-50 mb-2">{label}</div>
      <div className={`font-serif font-semibold ${small ? "text-base" : "text-2xl"} ${highlight ? "text-berry" : ""}`}>
        {value}
      </div>
    </div>
  );
}
