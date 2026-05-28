"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const EmptyCart: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-secondary/10 text-secondary"
      >
        <ShoppingBag size={48} />
      </motion.div>
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-heading text-3xl text-primary"
      >
        Your cart is empty
      </motion.h2>
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 max-w-md text-muted-foreground"
      >
        Looks like you haven't added anything to your cart yet. Explore our fresh collection of organic products and start your healthy journey today.
      </motion.p>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-10"
      >
        <Link href="/">
          <Button variant="outline" size="lg" className="rounded-full px-8 group">
            <ArrowLeft className="mr-2 transition-transform group-hover:-translate-x-1" size={18} />
            Back to Shop
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};
