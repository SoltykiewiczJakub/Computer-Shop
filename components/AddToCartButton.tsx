// components/AddToCartButton.tsx
"use client";

import { useTransition } from "react";
import { addToCart } from "@/lib/actions/cart";

export default function AddToCartButton({ productId }: { productId: number }) {
  const [isPending, startTransition] = useTransition();

  const handleAddToCart = () => {
    startTransition(async () => {
      const result = await addToCart(productId);
      if (!result.success) {
        alert(result.message); // Prosta obsługa błędu (np. brak logowania)
      }
    });
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={isPending}
      className={`
        w-full py-2 px-4 rounded-lg font-bold text-white transition-all
        ${isPending 
          ? "bg-slate-400 cursor-not-allowed" 
          : "bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        }
      `}
    >
      {isPending ? "Dodawanie..." : "Do koszyka"}
    </button>
  );
}