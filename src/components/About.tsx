"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { SectionHeading } from "./ui/SectionHeading"
import { StatCard } from "./ui/StatCard"

export function About() {
  return (
    <section id="about" className="py-24 max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SectionHeading>About Me</SectionHeading>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-gray-300 text-lg leading-relaxed space-y-4">
            <p>
              DevOps & Cloud Engineer with 4+ years of experience automating CI/CD pipelines, optimizing cloud infrastructure, and improving system reliability across AWS, Azure, and GCP. 
            </p>
            <p>
              Experienced in Kubernetes orchestration (AKS/EKS/GKE), monitoring and alerting systems (Prometheus, Grafana, ELK, Azure Monitor), and security enforcement across regulated environments. 
            </p>
            <p>
              Skilled in reducing operational toil, accelerating software delivery, and strengthening availability through robust automation, incident analysis, and observability engineering.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <StatCard number="4+" label="Years Experience" />
            <StatCard number="3" label="Cloud Platforms" />
            <StatCard number="2" label="AWS Certs" />
            <div className="glass-panel p-6 flex flex-col items-center justify-center text-center transform transition-transform hover:-translate-y-1">
              <div className="text-4xl font-bold text-brand-cyan mb-2 font-mono">∞</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Pipelines Built</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
