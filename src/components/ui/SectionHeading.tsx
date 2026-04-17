import * as React from "react"
import { cn } from "@/lib/utils"

interface SectionHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode
  subtitle?: string
}

export function SectionHeading({ children, subtitle, className, ...props }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <h2 
        className={cn(
          "text-3xl md:text-4xl font-bold mb-4 flex items-center gap-2",
          className
        )}
        {...props}
      >
        <span className="text-brand-blue">#</span>
        {children}
      </h2>
      {subtitle && (
        <p className="text-gray-400 max-w-2xl text-lg">{subtitle}</p>
      )}
    </div>
  )
}
