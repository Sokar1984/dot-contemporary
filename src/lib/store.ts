import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Lang } from "@/data/catalog";

export type InquireKind = "price" | "viewing" | "rent" | "general" | "ticket";

export interface CartItem {
  slug: string;
  qty: number;
}

export interface Inquiry {
  id: string;
  kind: InquireKind;
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
  workSlug?: string;
  planId?: string;
  createdAt: string;
}

interface UiState {
  lang: Lang;
  setLang: (lang: Lang) => void;
  hydrated: boolean;
  setHydrated: () => void;
}

export const useUi = create<UiState>()(
  persist(
    (set) => ({
      lang: "sk",
      setLang: (lang) => set({ lang }),
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "dot-ui",
      partialize: (s) => ({ lang: s.lang }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);

interface CartState {
  items: CartItem[];
  add: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (slug) => {
        const items = get().items;
        if (items.some((i) => i.slug === slug)) return;
        set({ items: [...items, { slug, qty: 1 }] });
      },
      remove: (slug) => set({ items: get().items.filter((i) => i.slug !== slug) }),
      clear: () => set({ items: [] }),
    }),
    { name: "dot-cart" },
  ),
);

interface InquiryState {
  inquiries: Inquiry[];
  add: (inquiry: Omit<Inquiry, "id" | "createdAt">) => Inquiry;
}

export const useInquiries = create<InquiryState>()(
  persist(
    (set, get) => ({
      inquiries: [],
      add: (inquiry) => {
        const row: Inquiry = {
          ...inquiry,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        };
        set({ inquiries: [row, ...get().inquiries] });
        return row;
      },
    }),
    { name: "dot-inquiries" },
  ),
);

interface Order {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  note: string;
  slugs: string[];
  total: number;
  createdAt: string;
}

interface OrderState {
  orders: Order[];
  lastId: string | null;
  place: (order: Omit<Order, "id" | "createdAt">) => Order;
}

export const useOrders = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      lastId: null,
      place: (order) => {
        const row: Order = {
          ...order,
          id: `DOT-${Date.now().toString().slice(-6)}`,
          createdAt: new Date().toISOString(),
        };
        set({ orders: [row, ...get().orders], lastId: row.id });
        return row;
      },
    }),
    { name: "dot-orders" },
  ),
);
