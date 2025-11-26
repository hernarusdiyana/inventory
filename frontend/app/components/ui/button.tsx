import React from "react";
import { cn } from "../../lib/utils";

export function Button({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-500 transition", 
        className
      )}
      {...props}
    />
  );
}
