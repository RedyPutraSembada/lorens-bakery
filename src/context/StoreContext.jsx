"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { OUTLETS } from "@/data/outlets";
import { formatRupiah } from "@/lib/utils";

const StoreContext = createContext(null);

const CART_STORAGE_KEY = "lorens_bakery_cart_v1";
const OUTLET_STORAGE_KEY = "lorens_bakery_outlet_v1";

const DEFAULT_CART = [
  {
    key: "whole-choco-brioche__Whole Ring (Reguler)__Dark Chocolate Lumer",
    slug: "whole-choco-brioche",
    name: "Whole Choco Brioche",
    image: "/images/product-whole-choco.jpg",
    size: "Whole Ring (Reguler)",
    flavor: "Dark Chocolate Lumer",
    note: "",
    unitPrice: 38000,
    qty: 2,
  },
  {
    key: "raisin-coffee-bun__Paket Hemat 3 pcs__Original Raisin Coffee",
    slug: "raisin-coffee-bun",
    name: "Raisin Coffee Bun (Paket 3 pcs)",
    image: "/images/product-raisin-coffee.jpg",
    size: "Paket Hemat 3 pcs",
    flavor: "Original Raisin Coffee",
    note: "",
    unitPrice: 15000,
    qty: 1,
  },
  {
    key: "birthday-cake-caramel-24cm__24 cm (16–20 porsi)__Salted Caramel (Signature)",
    slug: "birthday-cake-caramel-24cm",
    name: "Birthday Cake Caramel Signature",
    image: "/images/product-caramel-cake.jpg",
    size: "24 cm (16–20 porsi)",
    flavor: "Salted Caramel (Signature)",
    note: "Selamat Hari Guru Nasional!",
    unitPrice: 295000,
    qty: 1,
  },
];

const DEFAULT_OUTLET_SLUG = "villa-dago-pamulang";

// External store for cart & selected outlet (SSR-safe + localStorage persisted)
const listeners = new Set();
let cachedCartRaw = null;
let cachedCartValue = DEFAULT_CART;

function emitChange() {
  listeners.forEach((l) => l());
}

function subscribe(callback) {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    const onStorage = (e) => {
      if (e.key === CART_STORAGE_KEY || e.key === OUTLET_STORAGE_KEY) {
        callback();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(callback);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => listeners.delete(callback);
}

function getCartSnapshot() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === null) return DEFAULT_CART;
    if (raw === cachedCartRaw) return cachedCartValue;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      cachedCartRaw = raw;
      cachedCartValue = parsed;
      return cachedCartValue;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CART;
}

function getCartServerSnapshot() {
  return DEFAULT_CART;
}

function writeCart(nextCart) {
  try {
    const raw = JSON.stringify(nextCart);
    window.localStorage.setItem(CART_STORAGE_KEY, raw);
    cachedCartRaw = raw;
    cachedCartValue = nextCart;
  } catch {
    cachedCartValue = nextCart;
  }
  emitChange();
}

function getOutletSnapshot() {
  try {
    const saved = window.localStorage.getItem(OUTLET_STORAGE_KEY);
    if (saved && OUTLETS.some((o) => o.slug === saved)) return saved;
  } catch {
    // ignore
  }
  return DEFAULT_OUTLET_SLUG;
}

function getOutletServerSnapshot() {
  return DEFAULT_OUTLET_SLUG;
}

function writeOutlet(slug) {
  try {
    window.localStorage.setItem(OUTLET_STORAGE_KEY, slug);
  } catch {
    // ignore
  }
  emitChange();
}

export function StoreProvider({ children }) {
  const cart = useSyncExternalStore(
    subscribe,
    getCartSnapshot,
    getCartServerSnapshot
  );
  const selectedOutletSlug = useSyncExternalStore(
    subscribe,
    getOutletSnapshot,
    getOutletServerSnapshot
  );

  const selectedOutlet = useMemo(
    () => OUTLETS.find((o) => o.slug === selectedOutletSlug) || OUTLETS[0],
    [selectedOutletSlug]
  );

  const setSelectedOutletSlug = (slug) => {
    if (OUTLETS.some((o) => o.slug === slug)) {
      writeOutlet(slug);
    }
  };

  const addToCart = (product, options = {}) => {
    const size = options.size || product.sizes?.[0]?.label || "Reguler";
    const unitPrice = options.unitPrice ?? product.sizes?.[0]?.price ?? product.price;
    const flavor = options.flavor || product.flavors?.[0] || "";
    const note = (options.note || "").trim();
    const qtyToAdd = options.qty || 1;
    const key = `${product.slug}__${size}__${flavor}__${note}`;

    const current = getCartSnapshot();
    const existing = current.find((item) => item.key === key);
    const next = existing
      ? current.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qtyToAdd } : item
        )
      : [
          ...current,
          {
            key,
            slug: product.slug,
            name: product.name,
            image: product.image,
            size,
            flavor,
            note,
            unitPrice,
            qty: qtyToAdd,
          },
        ];
    writeCart(next);
  };

  const updateQty = (key, delta) => {
    const current = getCartSnapshot();
    const next = current
      .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
      .filter((item) => item.qty > 0);
    writeCart(next);
  };

  const removeFromCart = (key) => {
    const current = getCartSnapshot();
    writeCart(current.filter((item) => item.key !== key));
  };

  const clearCart = () => writeCart([]);

  const getProductQty = (slug) =>
    cart.filter((item) => item.slug === slug).reduce((sum, item) => sum + item.qty, 0);

  const decrementBySlug = (slug) => {
    const current = getCartSnapshot();
    const idx = current.findIndex((item) => item.slug === slug);
    if (idx === -1) return;
    const target = current[idx];
    const next =
      target.qty <= 1
        ? current.filter((_, i) => i !== idx)
        : current.map((item, i) => (i === idx ? { ...item, qty: item.qty - 1 } : item));
    writeCart(next);
  };

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [cart]
  );

  const value = {
    cart,
    selectedOutlet,
    selectedOutletSlug,
    setSelectedOutletSlug,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    getProductQty,
    decrementBySlug,
    totalItems,
    subtotal,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export function buildWhatsAppMessage({
  cart,
  outlet,
  deliveryMethod,
  customerName,
  customerPhone,
  scheduleTime,
  address,
  extraNote,
  isMember,
}) {
  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const memberDiscount = isMember ? Math.round(subtotal * 0.05) : 0;
  const finalTotal = subtotal - memberDiscount;

  const lines = [
    `Halo *${outlet.name}*!`,
    "Saya ingin memesan melalui website resmi Lorensbakery:",
    "",
    "*Rincian Pesanan:*",
  ];

  if (cart.length === 0) {
    lines.push("- (Belum ada item di keranjang)");
  } else {
    cart.forEach((item) => {
      const variant = [item.size, item.flavor].filter(Boolean).join(" · ");
      lines.push(
        `• ${item.qty}x ${item.name}${variant ? ` (${variant})` : ""} — ${formatRupiah(
          item.unitPrice * item.qty
        )}`
      );
      if (item.note) {
        lines.push(`  _Ucapan/Catatan: "${item.note}"_`);
      }
    });
  }

  lines.push("");
  lines.push(`*Subtotal:* ${formatRupiah(subtotal)}`);
  if (isMember) {
    lines.push(`*Estimasi Diskon Member (5%):* -${formatRupiah(memberDiscount)}`);
  }
  lines.push(`*Estimasi Total:* ${formatRupiah(finalTotal)}`);
  lines.push("");
  lines.push(`*Outlet Tujuan:* ${outlet.name}`);
  lines.push(
    `*Metode Penerimaan:* ${
      deliveryMethod === "pickup" ? "Pick Up (Ambil di Outlet)" : "Dikirim (Delivery)"
    }`
  );
  if (scheduleTime) lines.push(`*Waktu:* ${scheduleTime}`);
  if (customerName) lines.push(`*Nama Pemesan:* ${customerName}`);
  if (customerPhone) lines.push(`*No. WhatsApp:* ${customerPhone}`);
  if (deliveryMethod === "delivery" && address) {
    lines.push(`*Alamat Pengiriman:* ${address}`);
  }
  if (extraNote) {
    lines.push(`*Catatan Tambahan:* ${extraNote}`);
  }
  lines.push("");
  lines.push("Mohon konfirmasi ketersediaan & total akhirnya ya. Terima kasih!");
  return lines.join("\n");
}

export function buildWhatsAppUrl(waNumber, message) {
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}
