"use client";

import { createContext, useContext, useMemo, useReducer } from "react";

type CartItem = {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: "ADD_ITEM"; payload: Omit<CartItem, "quantity"> & { quantity?: number } }
  | { type: "REMOVE_ITEM"; payload: { id: string } }
  | { type: "SET_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR" };

const CartContext = createContext<{
  state: CartState;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
}>({
  state: { items: [] },
  addItem: () => undefined,
  removeItem: () => undefined,
  setQuantity: () => undefined,
  clear: () => undefined,
});

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.id === action.payload.id);
      const quantity = action.payload.quantity ?? 1;
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + quantity } : i,
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            id: action.payload.id,
            name: action.payload.name,
            price: action.payload.price,
            imageUrl: action.payload.imageUrl,
            quantity,
          },
        ],
      };
    }
    case "REMOVE_ITEM":
      return { items: state.items.filter((i) => i.id !== action.payload.id) };
    case "SET_QUANTITY":
      return {
        items: state.items.map((i) =>
          i.id === action.payload.id ? { ...i, quantity: action.payload.quantity } : i,
        ),
      };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const value = useMemo(
    () => ({
      state,
      addItem: (
        item: Omit<CartItem, "quantity">,
        quantity: number = 1,
      ) => dispatch({ type: "ADD_ITEM", payload: { ...item, quantity } }),
      removeItem: (id: string) => dispatch({ type: "REMOVE_ITEM", payload: { id } }),
      setQuantity: (id: string, quantity: number) =>
        dispatch({ type: "SET_QUANTITY", payload: { id, quantity } }),
      clear: () => dispatch({ type: "CLEAR" }),
    }),
    [state],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}

