"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { SectionHeading } from "./ui/SectionHeading"
import { SkillBadge } from "./ui/SkillBadge"

const skillCategories = [
  {
    name: "Cloud Services",
    skills: ["AWS", "ECS", "Lambda", "Aurora", "Athena", "S3", "IAM", "Azure", "GCP"]
  },
  {
    name: "IaC",
    skills: ["Terraform", "ARM", "CloudFormation", "Ansible", "Chef", "Puppet"]
  },
  {
    name: "CI/CD & Version Control",
    skills: ["Jenkins", "ArgoCD", "GitLab CI/CD", "Azure DevOps", "CircleCI", "Bamboo", "Nexus", "TeamCity", "Kafka", "GitHub Actions", "GitOps Workflows"]
  },
  {
    name: "Containers & Orchestration",
    skills: ["Docker", "Kubernetes", "AKS", "EKS", "GKE", "Helm"]
  },
  {
    name: "Monitoring & Observability",
    skills: ["Prometheus", "Grafana", "Splunk", "Datadog", "CloudWatch", "Nagios", "Moogsoft", "Elasticsearch"]
  },
  {
    name: "Scripting & Programming",
    skills: ["Python", "Bash", "PowerShell", "Go", "Groovy", "Java", "YAML", "C#"]
  },
  {
    name: "Databases",
    skills: ["Oracle", "MySQL", "MongoDB", "PostgreSQL", "Cassandra", "Snowflake", "SQL Server"]
  },
  {
    name: "AI/MLOps",
    skills: ["MLflow", "Kubeflow", "Claude", "GitHub Copilot", "ChatGPT", "MIG"]
  },
  {
    name: "Networking & OS",
    skills: ["VPC", "Route 53", "DNS", "HTTP/HTTPS", "SSH", "TCP/IP", "Linux", "Windows", "Ubuntu", "Red Hat", "CentOS", "Unix"]
  }
]

export function Skills() {
  const [activeCategory, setActiveCategory] = React.useState<string>("All")

  const categories = ["All", ...skillCategories.map(c => c.name)]

  const filteredSkills = activeCategory === "All" 
    ? skillCategories.flatMap(c => c.skills)
    : skillCategories.find(c => c.name === activeCategory)?.skills || []

  // Remove duplicates when showing All
  const displaySkills = Array.from(new Set(filteredSkills))

  return (
    <section id="skills" className="py-24 max-w-7xl mx-auto px-6">
      <SectionHeading subtitle="Technologies and tools I work with daily.">
        Technical Skills
      </SectionHeading>

      <div className="flex flex-wrap gap-3 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === category 
                ? "bg-brand-blue text-white" 
                : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        {displaySkills.map((skill, index) => (
          <motion.div
            key={`${skill}-${activeCategory}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.02 }}
          >
            <SkillBadge>{skill}</SkillBadge>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
