"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface LayoutWrapperProps {
  children: React.ReactNode;
  className?: string;
  asCard?: boolean;
}

export default function LayoutWrapper({
  children,
  className,
  asCard = true,
}: LayoutWrapperProps) {
  return (
    <div
      className={cn(
        "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8",
        asCard && "py-8 md:py-12",
        className
      )}
    >
      {children}
    </div>
  );
}
