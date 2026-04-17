import * as React from "react"
import { cn } from "@/lib/utils"

interface TimelineCardProps {
  title: string
  company: string
  date: string
  location: string
  highlights: string[]
  isLast?: boolean
}

export function TimelineCard({ title, company, date, location, highlights, isLast }: TimelineCardProps) {
  return (
    <div className="relative pl-8 md:pl-0">
      {/* Timeline Line (Desktop) */}
      <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-white/10 transform -translate-x-1/2 -z-10"></div>
      
      {/* Timeline Line (Mobile) */}
      {/* <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-white/10 -z-10"></div> */}

      <div className={cn(
        "md:w-1/2 mb-12 relative",
        "even:md:ml-auto even:md:pl-12 odd:md:pr-12",
        "pl-6 md:pl-0"
      )}>
        {/* Dot */}
        <div className="absolute top-6 -left-3 md:top-6 md:-left-3 h-6 w-6 rounded-full border-4 border-brand-bg bg-brand-cyan odd:md:-right-3 odd:md:left-auto"></div>

        <div className="glass-panel p-6 hover:bg-white/10 transition-colors">
          <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
          <div className="text-brand-blue font-medium mb-3">{company}</div>
          
          <div className="flex flex-col sm:flex-row sm:justify-between text-sm text-gray-400 mb-4 gap-2 font-mono pb-4 border-b border-white/10">
            <span>{date}</span>
            <span>{location}</span>
          </div>
          
          <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
            {highlights.map((highlight, index) => (
              <li key={index} className="leading-relaxed">
                <span className="-ml-2">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
