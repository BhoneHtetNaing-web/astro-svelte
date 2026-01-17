// src/stores/cartStore.ts
import { writable } from "svelte/store";

function createCart() {
  const { subscribe, update } = writable<CartItem[]>([]);

  return {
    subscribe,
    add: (item: Omit<CartItem, "qty">) =>
      update((cart) => {
        const existing = cart.find((i) => i.id === item.id);

        if (existing) {
          return cart.map((i) =>
            i.id === item.id ? { ...i, qty: i.qty + 1 } : i
          );
        }

        return [...cart, { ...item, qty: 1 }];
      }),

    remove: (id: string) => update((cart) => cart.filter((i) => i.id !== id)),

    clear: () => update(() => []),
  };
}

export const cart = createCart();
