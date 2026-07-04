import fs from "fs";
import path from "path";
import { Product } from "./types";

const dataPath = path.join(process.cwd(), "data", "products.json");

export function getProducts(): Product[] {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

export function saveProducts(products: Product[]) {
  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2), "utf-8");
}

export function getProduct(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function upsertProduct(product: Product) {
  const products = getProducts();
  const idx = products.findIndex((p) => p.id === product.id);
  if (idx >= 0) {
    products[idx] = product;
  } else {
    products.push(product);
  }
  saveProducts(products);
  return product;
}

export function deleteProduct(id: string) {
  const products = getProducts().filter((p) => p.id !== id);
  saveProducts(products);
}
