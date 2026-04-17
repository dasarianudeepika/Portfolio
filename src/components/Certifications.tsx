"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { SectionHeading } from "./ui/SectionHeading"

const certs = [
  {
    name: "AWS Certified Cloud Practitioner – Associate",
    issuer: "Amazon Web Services",
    link: "https://www.credly.com/badges/0e3c605b-d6c7-49c2-92a3-cbd18ae6b3b0/whatsapp",
    icon: "☁️"
  },
  {
    name: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    link: "https://www.credly.com/badges/b9a50d66-1135-4c87-ab61-0576200babf7/whatsapp",
    icon: "💻"
  }
]

export function Certifications() {
  return (
    <section id="certifications" className="py-24 max-w-7xl mx-auto px-6">
      <SectionHeading subtitle="Verified industry certifications and badges.">
        Certifications
      </SectionHeading>

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        {certs.map((cert, index) => (
          <motion.a
            href={cert.link}
            target="_blank"
            rel="noreferrer"
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-panel p-6 flex items-start gap-4 hover:bg-white/10 transition-all hover:-translate-y-1 hover:border-brand-blue/50 group"
          >
            <div className="text-4xl">{cert.icon}</div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-brand-cyan transition-colors">{cert.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{cert.issuer}</p>
              <span className="text-brand-blue text-sm font-medium flex items-center gap-1">
                View Credential <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
