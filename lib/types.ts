export type Product = {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  category: string;
  categoryAr: string;
  colors: string[];
  sizes: string[];
  description: string;
  descriptionAr: string;
  images: string[]; // gradient tokens for demo, or real uploaded image paths
  tag?: "New" | "Best Seller" | "Sold Out" | "";
  inStock: boolean;
};

export type OrderStatus = "Pending" | "Confirmed" | "Shipped" | "Cancelled";

export type OrderItem = {
  productId: string;
  name: string;
  color: string;
  size: string;
  qty: number;
  price: number;
};

export type Order = {
  id: string;
  createdAt: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  source: "whatsapp-click";
};
