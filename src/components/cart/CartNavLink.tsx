"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

export function CartNavLink() {
  const { state } = useCart();
  const count = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <Link href="/cart" className="relative inline-flex items-center gap-1 hover:underline">
      <span>Cart</span>
      {count > 0 ? (
        <span className="min-w-[1.25rem] rounded-full bg-black px-1.5 py-0.5 text-center text-[10px] font-semibold leading-none text-white">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </Link>
  );
}
