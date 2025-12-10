"use client"

import { motion } from "framer-motion"

const experience = [
  {
    company: "Serp Sci",
    role: "Content Writing Intern",
    period: "Sep 2022 - Oct 2022",
    achievements: [
      "Wrote 10+ SEO-optimized blogs using WordPress and Medium, increasing organic search traffic by 15%.",
      "Conducted keyword research using Google Trends and Ubersuggest, improving content engagement by 25%.",
      "Collaborated with the marketing team to align content with digital marketing goals, contributing to a 10% increase in web traffic.",
      "Updated website content, enhancing readability and structure, resulting in a 12% improvement in average session duration.",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Background</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Experience</h2>
        </motion.div>

        <div className="space-y-12">
          {experience.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border-l-2 border-foreground/20 pl-8 relative"
            >
              <div className="absolute left-[-5px] top-0 w-2 h-2 bg-foreground rounded-full" />

              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="font-serif text-xl md:text-2xl text-foreground">{job.role}</h3>
                  <p className="text-muted-foreground">{job.company}</p>
                </div>
                <p className="text-sm text-muted-foreground tracking-wide mt-2 md:mt-0">{job.period}</p>
              </div>

              <ul className="space-y-3">
                {job.achievements.map((achievement, i) => (
                  <li key={i} className="text-muted-foreground leading-relaxed flex gap-3">
                    <span className="text-foreground/40 mt-1.5 text-xs">●</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
