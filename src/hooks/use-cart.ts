"use client";

import { createContext, useContext } from "react";
export type Cart = Record<string, number>;
export const CartContext = createContext<(id: string, quantity?: number) => void>(() => {});
export const useAddToCart = () => useContext(CartContext);

export function readCart(): Cart {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem("mukhwas-cart") ?? "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([, n]) => Number.isInteger(n) && n > 0 && n <= 99));
  } catch {
    return {};
  }
}
