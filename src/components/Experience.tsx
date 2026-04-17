"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { SectionHeading } from "./ui/SectionHeading"
import { TimelineCard } from "./ui/TimelineCard"

const experiences = [
  {
    title: "Azure DevOps Engineer",
    company: "GM Financial",
    date: "Aug 2025 – Present",
    location: "Arlington, TX, USA",
    highlights: [
      "Provisioning infrastructure using Terraform and Ansible, achieving 40% faster provisioning times.",
      "Containerizing applications with AKS for scalable and resilient deployments.",
      "Implementing SLI/SLO tracking via Azure Monitor, leading to 30% faster incident detection.",
      "Orchestrating CI/CD pipelines integrating SonarQube and Nexus for security and quality.",
      "Conducting DRaaS drills and utilizing Prometheus for complete observability."
    ]
  },
  {
    title: "AWS DevOps Engineer",
    company: "McKesson",
    date: "June 2024 – May 2025",
    location: "Irving, TX, USA",
    highlights: [
      "Managed multi-account infrastructure using Terraform and CloudFormation, accelerating deployments by 35%.",
      "Maintained HIPAA/PHI-compliant AWS environments and deployed EKS microservices.",
      "Set up AIOps capabilities utilizing Datadog and Moogsoft for event correlation.",
      "Developed Python self-healing scripts that reduced manual operational work by 25%.",
      "Ensured configuration compliance and drift detection using Chef and Ansible."
    ]
  },
  {
    title: "GCP DevOps Engineer",
    company: "MakeMyTrip",
    date: "Sept 2021 – June 2023",
    location: "Bangalore, India",
    highlights: [
      "Provisioned GCP infrastructure using Terraform templates for scalable environments.",
      "Built and maintained CI/CD pipelines using Jenkins and Cloud Build, improving throughput by 30%.",
      "Deployed and managed Kubernetes workloads on GKE utilizing Helm charts.",
      "Configured robust monitoring and logging using Google Cloud Operations (Stackdriver).",
      "Drove cloud cost optimization initiatives saving 15% in monthly architectural costs."
    ]
  },
  {
    title: "Cloud Engineer",
    company: "Aurobindo Pharma",
    date: "June 2020 – Aug 2021",
    location: "Hyderabad, India",
    highlights: [
      "Designed CI/CD workflows using Jenkins and Chef for continuous delivery.",
      "Managed Docker containerization and Kubernetes deployments.",
      "Set up Nagios monitoring to oversee critical infrastructure health.",
      "Automated manual tasks using Python scripting, enhancing team productivity.",
      "Established effective GitHub branching strategies for scalable development."
    ]
  }
]

export function Experience() {
  return (
    <section id="experience" className="py-24 max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SectionHeading subtitle="My professional journey and career highlights.">
          Work Experience
        </SectionHeading>

        <div className="mt-16">
          {experiences.map((exp, index) => (
            <TimelineCard 
              key={index}
              {...exp}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
