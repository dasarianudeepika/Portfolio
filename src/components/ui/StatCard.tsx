import * as React from "react"

interface StatCardProps {
  number: string
  label: string
}

export function StatCard({ number, label }: StatCardProps) {
  return (
    <div className="glass-panel p-6 flex flex-col items-center justify-center text-center transform transition-transform hover:-translate-y-1">
      <div className="text-4xl font-bold text-brand-cyan mb-2 font-mono">{number}</div>
      <div className="text-sm text-gray-400 uppercase tracking-wider">{label}</div>
    </div>
  )
}
