"use client";

import { useCart } from "./CartContext";

type AddToCartButtonProps = {
  productId: string;
  name: string;
  price: number;
  imageUrl?: string;
};

export function AddToCartButton({ productId, name, price, imageUrl }: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() => addItem({ id: productId, name, price, imageUrl }, 1)}
      className="inline-flex items-center justify-center rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
    >
      Add to cart
    </button>
  );
}
