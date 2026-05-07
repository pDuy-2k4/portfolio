'use client'

import { motion } from 'framer-motion'
import { experience } from '@/data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className="section-badge">Experience</span>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center mb-14"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary">
            Here is a quick summary of my most recent experiences:
          </h2>
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {experience.map((entry, i) => (
            <motion.div
              key={entry.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="card-dark p-6 md:p-8">
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  {/* Company Logo placeholder + Info */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-bg-primary/50 border border-border-subtle flex items-center justify-center flex-shrink-0 text-accent font-bold text-lg">
                      {entry.company.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-text-primary font-bold text-lg">{entry.role}</h3>
                      <p className="text-accent text-sm font-medium">{entry.company}</p>
                    </div>
                  </div>
                  <span className="text-text-muted text-sm bg-bg-primary/50 px-4 py-1.5 rounded-full border border-border-subtle whitespace-nowrap self-start">
                    {entry.period}
                  </span>
                </div>

                {/* Bullets */}
                <ul className="space-y-3 pl-16">
                  {entry.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
                      <span className="text-accent mt-0.5 flex-shrink-0">•</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
