"use client"

import { motion } from "framer-motion"
import { FileText, BookOpen, MessageSquare, Share2, BookMarked, Sparkles } from "lucide-react"

const service = [
  {
    icon: FileText,
    title: "Blog Writing",
    description: "SEO-optimized blog posts that inform, engage, and drive organic traffic to your site.",
  },
  {
    icon: BookOpen,
    title: "Long-form Articles",
    description: "In-depth pieces that establish thought leadership and build trust with your audience.",
  },
  {
    icon: MessageSquare,
    title: "Storytelling Posts",
    description: "Narrative-driven content that connects emotionally and makes your brand memorable.",
  },
  {
    icon: Share2,
    title: "Social Media Content",
    description: "Scroll-stopping captions and threads that spark conversation and grow your community.",
  },
  {
    icon: BookMarked,
    title: "Book-related Content",
    description: "Reviews, author interviews, reading guides, and literary content for book lovers.",
  },
  {
    icon: Sparkles,
    title: "Brand Voice Development",
    description: "Finding and refining the unique voice that makes your brand unmistakably yours.",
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
            From quick social posts to comprehensive brand narratives, I craft content tailored to your goals and
            audience.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {service.map((service) => (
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
