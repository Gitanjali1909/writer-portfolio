"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-[5/5] relative bg-muted overflow-hidden">
              <Image
                src="/gin.jpg"
                alt="Gitanjali Soni - Content Writer"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">About</p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
              The writer behind the words
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I’m a content writer who loves breaking down complex ideas into clear, beginner-friendly writing.
                Most of my work lives in the world of technology, learning journeys, and book-driven storytelling.
                Whether it’s an explainer blog, a tools breakdown, or a quiet reflection inspired by a novel,
                I focus on writing that feels structured, readable, and honest.
              </p>

              <p>
                My writing journey started with tech articles on Medium and book reviews on Instagram, two spaces
                where I learned how to balance clarity with personality. Over time, I’ve built a consistent voice:
                calm, thoughtful, and rooted in helping readers understand something better than before.
              </p>

              <p>
                I believe good writing should never feel like a lecture. It should feel like someone sitting across
                from you, walking you through an idea without rushing, without jargon, and without making things
                harder than they need to be.
              </p>

              <p>
                Outside of writing, I’m usually reading a novel, exploring productivity tools I definitely don’t
                need, or trying to convince myself that my TBR pile is under control.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-xs text-muted-foreground tracking-widest uppercase mb-4">
                Writing Philosophy
              </p>
              <p className="font-serif text-lg text-foreground italic">
                “Write with clarity, write with intention, and write like the reader’s time actually matters.”
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
