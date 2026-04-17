"use client"

import * as React from "react"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)

  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Certifications", href: "#certifications" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-x-0 border-t-0 rounded-none bg-[#0a0f1e]/80">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold font-mono text-white tracking-tighter">
          AD<span className="text-brand-cyan">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-brand-cyan transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/resume.pdf"
            className="px-4 py-2 bg-brand-blue/10 text-brand-blue border border-brand-blue/30 rounded inline-flex items-center text-sm font-medium hover:bg-brand-blue/20 transition-colors"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 p-4 border-b border-white/10 bg-[#0a0f1e]/95 backdrop-blur-xl">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-base font-medium text-gray-300 hover:text-brand-cyan py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              className="px-4 py-2 bg-brand-blue/10 text-brand-blue border border-brand-blue/30 rounded inline-flex items-center justify-center text-sm font-medium"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
