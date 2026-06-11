import * as React from "react"
import { AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, label, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block font-label-md text-navy-deep mb-2">
            {label}
          </label>
        )}
        <input
          type={type}
          className={cn(
            "w-full rounded-lg border focus:ring-2 transition-all duration-300 bg-white px-3 py-2 text-on-surface",
            error 
              ? "border-emergency-red focus:ring-emergency-red focus:border-emergency-red" 
              : "border-outline-variant focus:ring-amber-accent focus:border-amber-accent",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="text-emergency-red text-sm mt-1 flex items-center gap-1" role="alert">
            <AlertCircle className="w-4 h-4" /> {error}
          </p>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"
