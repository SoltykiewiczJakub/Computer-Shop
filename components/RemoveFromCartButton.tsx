// components/RemoveFromCartButton.tsx
"use client";

import { useTransition } from "react";
import { removeItemFromCart } from "@/lib/actions/cart";

export default function RemoveFromCartButton({ itemId }: { itemId: number }) {
  const [isPending, startTransition] = useTransition();

  const handleRemove = () => {
    if (confirm("Czy na pewno chcesz usunąć ten produkt z koszyka?")) {
      startTransition(async () => {
        await removeItemFromCart(itemId);
      });
    }
  };

  return (
    <button
      onClick={handleRemove}
      disabled={isPending}
      className={`
        text-sm font-medium transition-colors
        ${isPending ? "text-gray-400 cursor-wait" : "text-red-600 hover:text-red-800 hover:underline"}
      `}
    >
      {isPending ? "Usuwanie..." : "Usuń"}
    </button>
  );
}