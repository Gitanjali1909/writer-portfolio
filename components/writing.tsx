"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const samples = [
  {
    id: 1,
    title: "Social Media Trends Analyzer",
  description: "A detailed walkthrough of my project analyzing real-world social media trends using Python, Pandas, and data visualization.",
  category: "Project Case Study",
  platform: "Medium",
  link: "https://medium.com/codex/project-3-social-media-trends-analyzer-d42b3866389c",
  featured: true,
  },
  {
    id: 2,
    title: "Introduction to Matplotlib",
  description: "A beginner-friendly guide to Matplotlib, covering figure/axes structure, basic plots, and styling options for Python visualizations.",
  category: "Technical Writing",
  platform: "Medium",
  link: "https://medium.com/python-in-plain-english/introduction-to-matplotlib-the-core-of-data-visualization-in-python-a98010bd2b01", 
  featured: true,
  },
  {
    id: 3,
    title: "Built My Portfolio!",
  description: "A walkthrough of my personal frontend portfolio, highlighting projects, skills, and development journey.",
  category: "Project Case Study / Dev Portfolio",
  platform: "Medium",
  link: "https://medium.com/@gitanjalisoni/built-my-portfolio-bd51b6b1b9c3",
  featured: true,
  },
  {
    id: 4,
    title: "The Striker – Book Review",
  description: "A candid review of ‘The Striker,’ analyzing character dynamics, pacing, and overall storytelling, blending personal insight with structured critique.",
  category: "Book Review / Storytelling",
  platform: "Instagram",
  link: "https://www.instagram.com/p/DSCaVYqkqjc/?img_index=1",
  featured: false,
  },
  {
    id: 5,
    title: "What Is Kafka?",
  description: "A simple, approachable introduction to Kafka and real-time data streaming for beginners, with practical examples and learning tips.",
  category: "Tech Explainer",
  platform: "Medium",
  link: "https://medium.com/ai-in-plain-english/what-is-kafka-a-beginner-friendly-guide-to-real-time-data-streaming-27564bccd4e6", 
  featured: true,
  },
  {
    id: 6,
    title: "The Job Market From 2020 to 2025",
  description: "An analytical take on the evolving job market, AI, layoffs, and opportunities for freshers and professionals, blending trends with actionable insights.",
  category: "Tech & Career Analysis",
  platform: "Medium",
  link: "https://medium.com/@gitanjalisoni/the-job-market-from-2020-to-2025-b002b1573095",
  featured: true,
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function WritingSamples() {
  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Selected Work</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Writing that connects</h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {samples.map((sample) => (
            <motion.article key={sample.id} variants={item} className="group">
              <Link
                href={sample.link}
                target={sample.link.startsWith("http") ? "_blank" : undefined}
                rel={sample.link.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block p-6 border border-border bg-card hover:bg-secondary/50 transition-all duration-300 h-full"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-xs text-muted-foreground tracking-widest uppercase">{sample.category}</span>
                  <ArrowUpRight
                    size={16}
                    className="text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                  />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3 text-balance">{sample.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{sample.description}</p>
                <span className="text-xs text-muted-foreground/70">{sample.platform}</span>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
