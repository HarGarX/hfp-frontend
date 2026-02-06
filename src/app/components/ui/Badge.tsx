import * as React from "react"
import { cn } from "../../lib/utils"

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "destructive" | "success" | "warning"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "border-transparent bg-indigo-100 text-indigo-700 hover:bg-indigo-200/80",
    secondary: "border-transparent bg-slate-100 text-slate-900 hover:bg-slate-200/80",
    outline: "text-slate-500 border-slate-200",
    destructive: "border-transparent bg-red-100 text-red-700 hover:bg-red-200/80",
    success: "border-transparent bg-emerald-100 text-emerald-700 hover:bg-emerald-200/80",
    warning: "border-transparent bg-amber-100 text-amber-700 hover:bg-amber-200/80",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
