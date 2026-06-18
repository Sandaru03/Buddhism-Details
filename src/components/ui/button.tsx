import * as React from "react"
import { cn } from "./card"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variants = {
      default: "bg-primary text-white hover:bg-primary-light shadow-md hover:shadow-premium-hover",
      outline: "border border-primary text-primary hover:bg-primary hover:text-white",
      ghost: "hover:bg-gray-100 text-gray-700",
    };
    
    const sizes = {
      default: "h-12 px-8 py-2",
      sm: "h-9 px-4 rounded-md",
      lg: "h-14 px-10 rounded-xl",
      icon: "h-10 w-10",
    };
    
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
