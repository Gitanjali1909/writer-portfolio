"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
      <div className="max-w-4xl mx-auto">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm text-muted-foreground tracking-widest uppercase mb-6"
        >
          Hello there,
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-8 text-balance"
        >
          I write clear, thoughtful content that makes complex ideas easier to understand.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10"
        >
          My work lives at the intersection of technology, learning, and storytelling. From beginner-friendly tech
          blogs to book-inspired reflections, I focus on writing that’s structured, honest, and useful content that
          respects the reader and leaves them with clarity, not confusion.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap gap-4"
        >
          <Link
            href="#work"
            className="inline-flex items-center px-6 py-3 bg-foreground text-background text-sm tracking-wide hover:bg-foreground/90 transition-colors duration-200"
          >
            View My Work
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center px-6 py-3 border border-border text-foreground text-sm tracking-wide hover:bg-secondary transition-colors duration-200"
          >
            Get in Touch
          </Link>
          <Link
            href="/gitanjali_content_writer.pdf" 
            target="_blank"
            className="inline-flex items-center px-6 py-3 bg-foreground text-background text-sm tracking-wide hover:bg-foreground/90 transition-colors duration-200"
          >
            View Resume
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-24 flex justify-center"
        >
          <Link
            href="#work"
            className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            aria-label="Scroll to work"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <ArrowDown size={20} />
            </motion.div>
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
