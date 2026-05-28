"use client";

import React from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Truck } from "lucide-react";
import Magnetic from "@/components/ui/motion/Magnetic";

interface CartSummaryProps {
  subtotal: number;
  shipping: number;
  tax: number;
}

export const CartSummary: React.FC<CartSummaryProps> = ({
  subtotal,
  shipping,
  tax,
}) => {
  const total = subtotal + shipping + tax;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="sticky top-24 rounded-3xl bg-white p-8 shadow-xl shadow-primary/5 border border-border/50"
    >
      <h2 className="font-heading text-2xl text-primary mb-6">Order Summary</h2>

      <div className="space-y-4">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <div className="flex items-center gap-2">
            <span>Estimated Shipping</span>
            <Truck size={14} className="text-secondary" />
          </div>
          <span className="font-medium text-foreground">
            {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Tax</span>
          <span className="font-medium text-foreground">${tax.toFixed(2)}</span>
        </div>

        <div className="my-6 border-t border-dashed border-border/60 pt-6">
          <div className="flex items-end justify-between">
            <span className="text-lg font-medium">Total</span>
            <span className="text-3xl font-heading text-primary">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        <Magnetic>
          <Button
            size="lg"
            className="w-full h-14 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-medium group"
          >
            Checkout Now
            <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={20} />
          </Button>
        </Magnetic>

        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <ShieldCheck size={16} />
            </div>
            <p>Secure checkout with 256-bit SSL encryption. Your data is protected.</p>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <Truck size={16} />
            </div>
            <p>Free express shipping on orders over $150.00. Arrives in 2-3 business days.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
