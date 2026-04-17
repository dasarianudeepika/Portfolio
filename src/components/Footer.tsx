"use client"

import * as React from "react"
import { Mail } from "lucide-react"
import { FaLinkedin, FaGithub } from "react-icons/fa"

export function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold font-mono text-white tracking-tighter">
            AD<span className="text-brand-cyan">.</span>
          </span>
          <span className="text-gray-500 text-sm ml-4">
            © {new Date().getFullYear()} Anudeepika Dasari. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://www.linkedin.com/in/anudeepika-dasari/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <FaLinkedin size={20} />
          </a>
          <a href="mailto:anudeepikadasari2901@gmail.com" className="text-gray-400 hover:text-white transition-colors">
            <Mail size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <FaGithub size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}
