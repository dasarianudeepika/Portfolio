import * as React from "react"
import { cn } from "@/lib/utils"

interface SkillBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function SkillBadge({ children, className, ...props }: SkillBadgeProps) {
  return (
    <div 
      className={cn(
        "px-4 py-2 glass-panel hover:bg-white/10 hover:border-brand-cyan/50 transition-colors flex items-center justify-center text-sm font-mono cursor-default",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
