import { create } from "zustand";

export const useCartStore = create((set) => ({
  items: [],

  addToCart: (product:any) =>
    set((state:any) => {
      const item = state.items.find((i:any) => i.id === product.id);
      if (item) {
        return {
          items: state.items.map((i:any) =>
            i.id === product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return { items: [...state.items, { ...product, quantity: 1 }] };
    }),

  removeFromCart: (id:String) =>
    set((state:any) => ({
      items: state.items.filter((i:any) => i.id !== id),
    })),

  clearCart: () => set({ items: [] }),
}));