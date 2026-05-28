"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { CartItem } from "@/components/pages/cart/CartItem";
import { CartSummary } from "@/components/pages/cart/CartSummary";
import { EmptyCart } from "@/components/pages/cart/EmptyCart";
import { Separator } from "@/components/ui/separator";

// Initial mock data
const INITIAL_ITEMS = [
  {
    id: "1",
    name: "Pure Organic Honey",
    variant: "Premium Raw Jar (500g)",
    price: 24.99,
    quantity: 1,
    image: "/honey.png",
  },
  {
    id: "2",
    name: "Cold Pressed Olive Oil",
    variant: "Extra Virgin (750ml)",
    price: 32.50,
    quantity: 1,
    image: "/olive-oil.png",
  },
  {
    id: "3",
    name: "Roasted Organic Almonds",
    variant: "Unsalted (250g)",
    price: 18.00,
    quantity: 2,
    image: "/almonds.png",
  },
];

export default function CartPage() {
  const [items, setItems] = useState(INITIAL_ITEMS);

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [items]
  );
  
  const shipping = subtotal > 150 ? 0 : 15.0;
  const tax = subtotal * 0.08; // 8% Tax

  return (
    <div className="min-h-screen bg-mesh pt-32 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Link
              href="/"
              className="group flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-4"
            >
              <ArrowLeft className="mr-2 transition-transform group-hover:-translate-x-1" size={16} />
              Continue Shopping
            </Link>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-heading text-5xl md:text-6xl text-primary"
            >
              Your Cart
              <span className="ml-4 text-2xl md:text-3xl text-secondary opacity-60">
                ({items.length} items)
              </span>
            </motion.h1>
          </div>
          
          {items.length > 0 && (
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
              <ShoppingBag size={16} className="text-secondary" />
              <span>Free shipping on orders over $150.00</span>
            </div>
          )}
        </div>

        <Separator className="mb-12 bg-border/40" />

        <AnimatePresence mode="wait">
          {items.length > 0 ? (
            <motion.div
              key="cart-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Items List */}
              <div className="lg:col-span-8">
                <div className="space-y-2">
                  <AnimatePresence>
                    {items.map((item) => (
                      <CartItem
                        key={item.id}
                        item={item}
                        onUpdateQuantity={updateQuantity}
                        onRemove={removeItem}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Summary Sidebar */}
              <div className="lg:col-span-4">
                <CartSummary subtotal={subtotal} shipping={shipping} tax={tax} />
              </div>
            </motion.div>
          ) : (
            <EmptyCart key="empty-cart" />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
