"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { SectionHeading } from "./ui/SectionHeading"
import { Send } from "lucide-react"

export function Contact() {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success">("idle")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("submitting")
    
    // NOTE: Implement EmailJS or Formspree integration here
    setTimeout(() => {
      setStatus("success")
      ;(e.target as HTMLFormElement).reset()
    }, 1500)
  }

  return (
    <section id="contact" className="py-24 max-w-7xl mx-auto px-6">
      <SectionHeading subtitle="Have a question or want to work together? Let's connect.">
        Get In Touch
      </SectionHeading>

      <div className="grid md:grid-cols-2 gap-12 mt-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="space-y-8 glass-panel p-8">
            <div>
              <h4 className="text-lg font-bold text-white mb-2">Email</h4>
              <a href="mailto:anudeepikadasari2901@gmail.com" className="text-gray-400 hover:text-brand-cyan transition-colors">anudeepikadasari2901@gmail.com</a>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-2">Phone</h4>
              <p className="text-gray-400">+1 (945) 290-6894</p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-2">Location</h4>
              <p className="text-gray-400">Irving, TX, USA</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required 
                  className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
              <input 
                type="text" 
                id="subject" 
                required 
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                placeholder="Job Opportunity"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
              <textarea 
                id="message" 
                required 
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all resize-y"
                placeholder="Hello Anudeepika..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={status === "submitting" || status === "success"}
              className="w-full bg-brand-blue hover:bg-blue-600 text-white font-medium py-4 px-6 rounded-md transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === "idle" && (
                <>Send Message <Send size={18} /></>
              )}
              {status === "submitting" && "Sending..."}
              {status === "success" && "Message Sent!"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
