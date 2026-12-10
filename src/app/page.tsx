"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
  MessageCircle,
  Search,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Truck,
  ArrowRight,
  Info,
} from "lucide-react";
import { PRODUCTS, Product, WHATSAPP_NUMBER } from "@/data/products";

interface CartItem {
  product: Product;
  quantity: number;
}

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Dhammaan");
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 450);
    return () => clearTimeout(timer);
  }, []);

  // Selected product for viewing details before ordering
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalQty, setModalQty] = useState(1);

  // Customer info for WhatsApp order
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerNotes, setCustomerNotes] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PRODUCTS.map((p) => p.category)));
    return ["Dhammaan", ...unique];
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((prod) => {
      const matchesCategory =
        selectedCategory === "Dhammaan" || prod.category === selectedCategory;
      const matchesQuery =
        !q ||
        prod.name.toLowerCase().includes(q) ||
        prod.shortDesc.toLowerCase().includes(q) ||
        prod.details.toLowerCase().includes(q) ||
        prod.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setModalQty(1);
  };

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });

    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const buildWhatsAppUrl = (items: CartItem[]) => {
    const lines = [
      "Salaam Kamadeg! Waxaan rabaa inaan dalbado alaabtan:",
      "",
      ...items.map(
        (item, idx) => `${idx + 1}. *${item.product.name}* — Tirada: ${item.quantity}`
      ),
    ];

    if (
      customerName.trim() ||
      customerPhone.trim() ||
      customerAddress.trim() ||
      customerNotes.trim()
    ) {
      lines.push("");
    }
    if (customerName.trim()) lines.push(`*Magaca:* ${customerName.trim()}`);
    if (customerPhone.trim()) lines.push(`*Telefoonka:* ${customerPhone.trim()}`);
    if (customerAddress.trim()) lines.push(`*Cinwaanka:* ${customerAddress.trim()}`);
    if (customerNotes.trim()) lines.push(`*Faahfaahin:* ${customerNotes.trim()}`);

    const text = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  };

  const handleOrderCartWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const url = buildWhatsAppUrl(cart);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleModalWhatsAppOrder = () => {
    if (!selectedProduct) return;
    const url = buildWhatsAppUrl([{ product: selectedProduct, quantity: modalQty }]);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5">
            <div className="group overflow-hidden rounded-2xl bg-white px-3 py-1.5 shadow-xs ring-1 ring-slate-200/80 transition duration-300 hover:shadow-md">
              <img
                src="/images/kamadeg-logo.jpg"
                alt="Kamadeg Logo"
                className="h-10 w-auto object-contain mix-blend-multiply transition duration-300 group-hover:scale-105 sm:h-12"
              />
            </div>
            <div className="hidden md:block">
              <p className="text-xs font-semibold tracking-wide text-slate-600">
                Alaab Tayo Leh • Dalab Degdeg ah
              </p>
              <p className="text-[11px] text-emerald-600 font-medium">
                100% Original &amp; La Hubiyey
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Cart-ka</span>
              {totalItems > 0 && (
                <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1.5 text-xs font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Banner */}
        <section className="animate-fade-up relative mb-10 overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-[#1e2d3d] to-emerald-950 p-7 text-white shadow-xl sm:p-12">
          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-300 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ku soo dhawoow Kamadeg</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Alaab Tayo Sare Leh oo{" "}
                <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
                  100% Original
                </span>{" "}
                ah
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Ka eeg alaabta ugu cusub uguna tayada wanaagsan qaybta hoose. Dooro alaabta aad rabto kadibna si toos ah oo degdeg ah uga dalbo WhatsApp.
              </p>

              {/* Trust Badges */}
              <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-slate-200">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-xs">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Tayo la Hubiyey
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-xs">
                  <Truck className="h-4 w-4 text-emerald-400" />
                  Gaarsiin Degdeg ah
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-xs">
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  Dalab Toos ah (WhatsApp)
                </span>
              </div>
            </div>

            {/* Search Box */}
            <div className="w-full lg:w-80">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <label
                  htmlFor="product-search"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Raadi Alaabta
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
                  <input
                    id="product-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Magaca alaabta..."
                    suppressHydrationWarning
                    className="w-full rounded-xl border border-white/20 bg-white/15 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-300 outline-none transition focus:border-emerald-400 focus:bg-white/20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Glows */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-teal-400/10 blur-3xl" />
        </section>

        {/* Section Header & Category Filter */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Alaabta La Heli Karo
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Guji alaabta si aad u akhrido faahfaahinta iyo qaabka isticmaalka
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-slate-900 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
              >
                <div className="skeleton-shimmer aspect-[4/3] w-full border-b border-slate-100" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="skeleton-shimmer mb-2.5 h-3 w-28 rounded-full" />
                  <div className="skeleton-shimmer mb-2 h-5 w-3/4 rounded-lg" />
                  <div className="skeleton-shimmer mb-1.5 h-3.5 w-full rounded-md" />
                  <div className="skeleton-shimmer mb-4 h-3.5 w-5/6 rounded-md" />
                  <div className="skeleton-shimmer mb-5 h-10 w-full rounded-2xl" />
                  <div className="flex gap-2.5">
                    <div className="skeleton-shimmer h-11 flex-1 rounded-2xl" />
                    <div className="skeleton-shimmer h-11 w-24 rounded-2xl" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="animate-fade-up rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-slate-500">
              Wax alaab ah lagama helin raadintaada.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Dhammaan");
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
            >
              Muuji dhammaan alaabta
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <article
                key={product.id}
                style={{ animationDelay: `${index * 70}ms` }}
                className="animate-fade-up group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-900/5"
              >
                {/* Product Image Stage */}
                <div
                  onClick={() => openProductModal(product)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-slate-100 bg-white p-5"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />

                  {product.badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-slate-900/90 px-3 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur-xs">
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-600">
                    {product.category}
                  </span>

                  <h3
                    onClick={() => openProductModal(product)}
                    className="mb-2 cursor-pointer text-lg font-bold leading-snug text-slate-900 transition group-hover:text-emerald-700"
                  >
                    {product.name}
                  </h3>

                  <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">
                    {product.shortDesc}
                  </p>

                  <div className="mb-5 rounded-2xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">
                      Isticmaalka:{" "}
                    </span>
                    <span className="line-clamp-1">{product.usage}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2.5">
                    <button
                      onClick={() => openProductModal(product)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
                    >
                      <Info className="h-4 w-4" />
                      <span>Faahfaahin & Dalbo</span>
                    </button>

                    <button
                      onClick={() => addToCart(product, 1)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 active:scale-[0.98]"
                      title="Ku dar Cart-ka"
                    >
                      {addedId === product.id ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                      <span>Cart</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <img
                src="/images/kamadeg-logo.jpg"
                alt="Kamadeg Logo"
                className="h-11 w-auto object-contain mix-blend-multiply sm:h-12"
              />
              <p className="max-w-sm text-sm text-slate-500">
                Alaab tayo sare leh, xog cad, iyo dalab degdeg ah oo toos ugu tagaya WhatsApp.
              </p>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Nagala soo xiriir WhatsApp</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
            © 2026 Kamadeg. Dhammaan xuquuqdu way dhowran tahay.
          </div>
        </div>
      </footer>

      {/* Product Details & Direct WhatsApp Order Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="animate-modal-in relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-slate-100 p-2 text-slate-700 transition hover:bg-slate-200"
              aria-label="Xir"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full border-b border-slate-100 bg-white p-6">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="p-6">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                  {selectedProduct.category}
                </span>
                {selectedProduct.badge && (
                  <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    {selectedProduct.badge}
                  </span>
                )}
              </div>

              <h2 className="mb-3 text-xl font-bold text-slate-900">
                {selectedProduct.name}
              </h2>

              <div className="mb-4 space-y-3 text-sm text-slate-600">
                <div>
                  <span className="font-semibold text-slate-900">
                    Faahfaahinta Alaabta:
                  </span>
                  <p className="mt-1 leading-relaxed">{selectedProduct.details}</p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-3.5">
                  <span className="font-semibold text-slate-900">
                    Qaabka Isticmaalka:
                  </span>
                  <p className="mt-0.5 text-slate-600">{selectedProduct.usage}</p>
                </div>
              </div>

              {/* Quantity & Order */}
              <div className="mb-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-medium text-slate-700">
                  Tirada (Quantity):
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-6 text-center font-semibold text-slate-900">
                    {modalQty}
                  </span>
                  <button
                    onClick={() => setModalQty((q) => q + 1)}
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    addToCart(selectedProduct, modalQty);
                    setSelectedProduct(null);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Ku dar Cart</span>
                </button>

                <button
                  onClick={handleModalWhatsAppOrder}
                  className="inline-flex flex-[1.5] items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Dalbo WhatsApp ({modalQty})</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Slide-over Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs">
          <div className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900">
                  Dalabkaaga ({totalItems})
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Xir Cart-ka"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="flex h-48 flex-col items-center justify-center text-center">
                  <ShoppingBag className="mb-3 h-10 w-10 text-slate-300" />
                  <p className="text-sm text-slate-500">
                    Cart-kaagu waa madhan yahay. Dooro alaab si aad u dalbato.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-16 w-16 rounded-xl border border-slate-100 bg-white object-contain p-1"
                      />
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-slate-900">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-500">{product.category}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(product.id, -1)}
                            className="rounded-md border border-slate-200 p-1 text-slate-700 hover:bg-slate-100"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-6 text-center text-sm font-semibold text-slate-900">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(product.id, 1)}
                            className="rounded-md border border-slate-200 p-1 text-slate-700 hover:bg-slate-100"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        aria-label="Ka saar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Customer Details Form */}
              {cart.length > 0 && (
                <form
                  id="whatsapp-order-form"
                  onSubmit={handleOrderCartWhatsApp}
                  className="mt-6 space-y-3 border-t border-slate-200 pt-5"
                >
                  <h3 className="text-sm font-semibold text-slate-700">
                    Macluumaadkaaga (Ikhtiyaari)
                  </h3>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Magacaaga"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
                  />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Lambarka Telefoonka"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
                  />
                  <input
                    type="text"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Cinwaanka / Degmada"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
                  />
                  <textarea
                    rows={2}
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="Faahfaahin dheeraad ah..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
                  />
                </form>
              )}
            </div>

            {/* Drawer Footer */}
            {cart.length > 0 && (
              <div className="border-t border-slate-200 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-slate-500">Wadarta Alaabta</span>
                  <span className="text-base font-bold text-slate-900">
                    {totalItems} xabbo
                  </span>
                </div>
                <button
                  type="submit"
                  form="whatsapp-order-form"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Ku Dalbo WhatsApp</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
