"use client";
import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "genre" | "rating" | "year" | "quality";
}

const variantStyles = {
  genre: "bg-white/10 text-white/80 border border-white/10",
  rating: "bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30",
  year: "bg-white/10 text-white/60",
  quality: "bg-[#E50914]/20 text-[#E50914] border border-[#E50914]/30 font-bold uppercase",
};

export function Badge({ variant = "genre", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
