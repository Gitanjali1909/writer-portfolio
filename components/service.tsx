"use client"

import { motion } from "framer-motion"
import { FileText, BookOpen, MessageSquare, Share2, BookMarked, Sparkles } from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "Blog Writing",
    description:
      "SEO-friendly and beginner-focused tech blogs and articles, written for clarity and engagement.",
  },
  {
    icon: BookOpen,
    title: "Long-form Articles",
    description:
      "Well-researched pieces that explain complex topics simply, including tech tutorials and guides.",
  },
  {
    icon: MessageSquare,
    title: "Storytelling Posts",
    description:
      "Narrative-driven content inspired by books or personal insights, creating a connection with readers.",
  },
  {
    icon: Share2,
    title: "Social Media Content",
    description:
      "Instagram posts, threads, and captions that communicate ideas clearly and creatively.",
  },
  {
    icon: BookMarked,
    title: "Book-related Content",
    description:
      "Reviews, reflections, and reading notes designed to inform and engage book lovers.",
  },
  {
    icon: Sparkles,
    title: "Brand Voice Development",
    description:
      "Helping define a consistent tone and style for your writing or social accounts.",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Services</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">How I can help</h2>
          <p className="text-muted-foreground max-w-xl">
            These are the types of content I specialize in. 
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={item} className="group">
              <div className="mb-4">
                <service.icon
                  size={24}
                  className="text-foreground/70 group-hover:text-foreground transition-colors duration-200"
                />
              </div>
              <h3 className="font-serif text-lg text-foreground mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
