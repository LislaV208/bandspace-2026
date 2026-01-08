'use client';

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from "@/lib/utils";

const logoVariants = cva(
  "font-black tracking-tight text-white select-none leading-none",
  {
    variants: {
      size: {
        sm: "text-lg",
        md: "text-xl",
        lg: "text-2xl",
        xl: "text-3xl",
        "2xl": "text-5xl",
        "3xl": "text-6xl",
        "4xl": "text-7xl",
        "5xl": "text-8xl",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

interface LogoProps 
  extends React.HTMLAttributes<HTMLDivElement>, 
    VariantProps<typeof logoVariants> {}

export const Logo: React.FC<LogoProps> = ({ className, size, ...props }) => {
  return (
    <div className={cn(logoVariants({ size, className }))} {...props}>
      Band<span className="text-brand-500">Space</span>
    </div>
  );
};