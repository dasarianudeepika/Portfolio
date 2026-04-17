"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MapPin, Mail, Phone } from "lucide-react"
import { FaLinkedin } from "react-icons/fa"

const skills = ["AWS", "Azure", "GCP", "Kubernetes", "Terraform"]

export function Hero() {
  const [currentSkill, setCurrentSkill] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % skills.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-brand-blue/20 blur-[120px] rounded-full opacity-50 pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col items-start relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-brand-cyan font-mono mb-4 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-brand-cyan inline-block"></span>
            Hi, my name is
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Anudeepika Dasari.
          </h1>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-400 mb-6">
            DevOps & Cloud Engineer.
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-8 leading-relaxed">
            Automating the future — one pipeline at a time with{" "}
            <span className="text-white font-mono inline-block w-[140px]">
              {skills[currentSkill]}
            </span>
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a href="mailto:anudeepikadasari2901@gmail.com" className="flex items-center gap-2 bg-brand-blue hover:bg-blue-600 text-white px-6 py-3 rounded-md font-medium transition-colors">
              <Mail size={18} /> Email Me
            </a>
            <a href="https://www.linkedin.com/in/anudeepika-dasari/" target="_blank" rel="noreferrer" className="flex items-center gap-2 glass-panel hover:bg-white/10 px-6 py-3 font-medium transition-colors">
              <FaLinkedin size={18} /> LinkedIn
            </a>
            <div className="flex items-center gap-2 px-6 py-3 text-gray-400">
              <MapPin size={18} /> Irving, TX
            </div>
            <div className="flex items-center gap-2 px-6 py-3 text-gray-400 hidden sm:flex">
              <Phone size={18} /> +1 (945) 290-6894
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
