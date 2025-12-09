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
            <div className="aspect-[4/5] relative bg-muted overflow-hidden">
              <Image
                src="/professional-writer-portrait-minimal-aesthetic-war.jpg"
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
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">The writer behind the words</h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I've always been the person scribbling in notebooks, underlining passages in books, and finding the
                perfect word when others couldn't. Writing isn't just my profession—it's how I process the world.
              </p>
              <p>
                After a decade in editorial and brand content, I've worked with startups finding their voice,
                established brands refreshing their narrative, and publications looking for stories that matter. My
                background spans wellness, tech, lifestyle, and literary spaces.
              </p>
              <p>
                My writing style? Think warm but not fluffy. Clear but not cold. I believe good content should feel like
                a conversation with a smart friend—one who respects your time and leaves you thinking.
              </p>
              <p>
                When I'm not writing, you'll find me buried in a novel, hunting for the perfect coffee shop, or
                convincing myself that my plant collection is "reasonable."
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-xs text-muted-foreground tracking-widest uppercase mb-4">Writing Philosophy</p>
              <p className="font-serif text-lg text-foreground italic">
                "Write like you're talking to someone you respect—clearly, honestly, and with something worth saying."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
