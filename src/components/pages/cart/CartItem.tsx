"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CartItemProps {
  item: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    variant?: string;
  };
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onUpdateQuantity,
  onRemove,
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group relative flex flex-col sm:flex-row items-center gap-6 py-8 border-b border-border/50 last:border-0"
    >
      {/* Product Image */}
      <div className="relative aspect-square w-32 overflow-hidden rounded-xl bg-muted/30">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-start justify-between">
          <h3 className="font-heading text-xl text-primary">{item.name}</h3>
          <button
            onClick={() => onRemove(item.id)}
            className="text-muted-foreground hover:text-destructive transition-colors p-1"
          >
            <X size={18} />
          </button>
        </div>
        {item.variant && (
          <p className="text-sm text-muted-foreground">{item.variant}</p>
        )}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          {/* Quantity Selector */}
          <div className="flex items-center rounded-full border border-border bg-background p-1 shadow-sm">
            <button
              onClick={() => onUpdateQuantity(item.id, -1)}
              disabled={item.quantity <= 1}
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-muted disabled:opacity-30"
            >
              <Minus size={14} />
            </button>
            <span className="w-10 text-center font-medium text-sm">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(item.id, 1)}
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-muted"
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Pricing */}
          <div className="flex flex-col items-end">
            <p className="text-sm text-muted-foreground">
              ${item.price.toFixed(2)} / unit
            </p>
            <p className="font-heading text-lg text-primary">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
