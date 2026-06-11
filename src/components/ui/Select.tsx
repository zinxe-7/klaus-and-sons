import * as React from "react"
import { AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
  label?: string;
  options: { label: string; value: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, label, options, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block font-label-md text-navy-deep mb-2">
            {label}
          </label>
        )}
        <select
          className={cn(
            "w-full rounded-lg border focus:ring-2 transition-all duration-300 bg-white px-3 py-2 text-on-surface appearance-none",
            error 
              ? "border-emergency-red focus:ring-emergency-red focus:border-emergency-red" 
              : "border-outline-variant focus:ring-amber-accent focus:border-amber-accent",
            className
          )}
          ref={ref}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <p className="text-emergency-red text-sm mt-1 flex items-center gap-1" role="alert">
            <AlertCircle className="w-4 h-4" /> {error}
          </p>
        )}
      </div>
    )
  }
)
Select.displayName = "Select"
