"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { SectionHeading } from "./ui/SectionHeading"

export function Education() {
  return (
    <section id="education" className="py-24 max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SectionHeading>Education</SectionHeading>

        <div className="glass-panel p-8 md:p-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/5 rounded-full blur-3xl -z-10 group-hover:bg-brand-cyan/10 transition-colors"></div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">M.S. in Science and Technology</h3>
              <div className="text-xl text-brand-blue font-medium mb-4">University of Missouri Kansas City</div>
            </div>
            
            <div className="text-left md:text-right font-mono">
              <div className="text-white bg-white/10 px-4 py-2 rounded mb-2 inline-block">Aug 2023 – May 2025</div>
              <div className="text-gray-400 text-sm">Kansas City, MO, USA</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
