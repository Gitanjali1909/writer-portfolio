"use client"

import { motion } from "framer-motion"

const testimonial = [
  {
    quote:
      "Sarah has this rare ability to capture exactly what we were trying to say—but better. Our blog traffic increased 150% after working with her.",
    author: "Emma Chen",
    role: "Founder, Bloom Wellness",
  },
  {
    quote:
      "Working with Sarah felt less like hiring a writer and more like finding a creative partner. She understood our brand from day one.",
    author: "Marcus Rivera",
    role: "CEO, Storyline Studios",
  },
  {
    quote: "Her writing doesn't just inform—it moves people. We've never had more engagement on our content.",
    author: "Priya Sharma",
    role: "Marketing Director, Kindle Press",
  },
]

export function Testimonial() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Testimonials</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Kind words from clients</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonial.map((testimonial, index) => (
            <motion.blockquote
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="border-t border-border pt-6"
            >
              <p className="text-foreground leading-relaxed mb-6 text-balance">"{testimonial.quote}"</p>
              <footer>
                <cite className="not-italic">
                  <span className="block text-sm font-medium text-foreground">{testimonial.author}</span>
                  <span className="block text-xs text-muted-foreground mt-1">{testimonial.role}</span>
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
