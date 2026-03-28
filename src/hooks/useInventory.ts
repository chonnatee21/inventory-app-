import  { useState } from "react";
import type { Product } from "../types";

export default function useInventory() {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity,
    };

    setProducts((prev) => [...prev, newProduct]);
  };

  const updateQuantity = (id: number, change: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, quantity: Math.max(0, p.quantity + change) }
          : p
      )
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
  };
}