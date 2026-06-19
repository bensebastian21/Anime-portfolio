"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";
import { motion } from "framer-motion";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
}

export const AuroraBackground = ({
  className,
  children,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col min-h-screen items-center justify-center bg-[#bae6fd] overflow-hidden",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 pointer-events-none">
        {/* Sun */}
        <div className="absolute top-10 left-10 md:top-20 md:left-20 w-32 h-32 bg-yellow-200 rounded-full blur-[4px] shadow-[0_0_80px_rgba(253,224,71,0.8)]" />
        
        {/* Clouds */}
        <motion.div 
          initial={{ x: -100 }}
          animate={{ x: "100vw" }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 w-48 h-16 bg-white rounded-full opacity-80 blur-[2px]" 
        />
        <motion.div 
          initial={{ x: -300 }}
          animate={{ x: "100vw" }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute top-40 w-64 h-20 bg-white rounded-full opacity-60 blur-[2px]" 
        />
        <motion.div 
          initial={{ x: -200 }}
          animate={{ x: "100vw" }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute top-64 w-32 h-12 bg-white rounded-full opacity-70 blur-[2px]" 
        />

        {/* Rolling Hills at bottom */}
        <div className="absolute bottom-0 w-[150%] left-[-25%] h-64 bg-[#86efac] rounded-t-full opacity-80 blur-[1px]" />
        <div className="absolute bottom-[-50px] w-[120%] left-[-10%] h-48 bg-[#4ade80] rounded-t-full opacity-90 blur-[1px]" />
      </div>
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};
