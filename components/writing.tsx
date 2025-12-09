"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const samples = [
  {
    id: 1,
    title: "The Art of Slowing Down",
    description: "A personal essay on rediscovering stillness in a world obsessed with speed.",
    category: "Personal Essay",
    platform: "Medium",
    link: "https://medium.com",
    featured: true,
  },
  {
    id: 2,
    title: "Building a Brand That Breathes",
    description: "How startups can develop authentic brand voices that resonate with their audience.",
    category: "Long-form Article",
    platform: "Blog",
    link: "#",
  },
  {
    id: 3,
    title: "Letters to My Younger Self",
    description: "A series exploring growth, mistakes, and the beauty of becoming.",
    category: "Storytelling",
    platform: "Instagram",
    link: "https://instagram.com",
  },
  {
    id: 4,
    title: "The Books That Changed Everything",
    description: "Reviews and reflections on literature that shaped my worldview.",
    category: "Book Content",
    platform: "Goodreads",
    link: "https://goodreads.com",
  },
  {
    id: 5,
    title: "Finding Home in Words",
    description: "A meditation on language, belonging, and the stories we inherit.",
    category: "Creative Writing",
    platform: "Medium",
    link: "https://medium.com",
  },
  {
    id: 6,
    title: "The Quiet Revolution of Self-Care",
    description: "Why rest isn't lazy—it's revolutionary. A wellness brand campaign.",
    category: "Brand Copywriting",
    platform: "Client Work",
    link: "#",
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
