"use client";

import { useCart } from "@/components/cart/CartContext";
import Link from "next/link";
import { useState } from "react";

export default function CartPage() {
  const { state, setQuantity, removeItem, clear } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const total = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="flex w-full flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">Your cart</h1>

      {state.items.length === 0 ? (
        <div className="space-y-3 text-sm text-zinc-500">
          <p>Your cart is empty.</p>
          <Link
            href="/products"
            className="inline-flex text-sm text-black underline underline-offset-4"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="space-y-4">
            {state.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-3"
              >
                {item.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-20 w-20 rounded object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded bg-zinc-100 text-[10px] text-zinc-400">
                    No image
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-medium">{item.name}</h2>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-xs text-zinc-500 hover:text-zinc-800"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span>${item.price.toFixed(2)}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-zinc-500">Qty</span>
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                          setQuantity(item.id, Number(e.target.value) || 1)
                        }
                        className="w-16 rounded border border-zinc-200 px-2 py-1 text-xs"
                      />
                    </div>
                    <span className="font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={clear}
              className="text-xs text-zinc-500 hover:text-zinc-800"
            >
              Clear cart
            </button>
          </div>

          <div className="space-y-4 rounded-lg border border-zinc-200 bg-white p-4">
            <h2 className="text-sm font-semibold">Checkout</h2>
            <p className="text-xs text-zinc-500">
              This is a demo checkout. Submitting the form will not create a
              real order.
            </p>
            <form
              className="space-y-3 text-xs"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="space-y-1">
                <label className="block text-zinc-600" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="w-full rounded border border-zinc-200 px-2 py-1"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-zinc-600" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded border border-zinc-200 px-2 py-1"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-zinc-600" htmlFor="notes">
                  Notes (optional)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  className="w-full rounded border border-zinc-200 px-2 py-1"
                />
              </div>
              <div className="flex items-center justify-between pt-2 text-sm">
                <span className="font-medium">Total</span>
                <span className="font-semibold">${total.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-black px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800"
              >
                Place order (demo)
              </button>
              {submitted && (
                <p className="pt-2 text-[11px] text-emerald-600">
                  Order submitted (demo). In a real app, this would create an
                  order via your backend / payment provider.
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

