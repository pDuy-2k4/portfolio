'use client'

import { motion } from 'framer-motion'
import { FiBriefcase } from 'react-icons/fi'
import { experience } from '@/data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-bg-card/20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-2">Career</p>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">Where I&apos;ve been building things</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-accent/20" />

          <div className="space-y-10 pl-16">
            {experience.map((entry, i) => (
              <motion.div
                key={entry.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative"
              >
                {/* Dot */}
                <div className="absolute -left-10 top-1.5 w-4 h-4 rounded-full bg-accent border-4 border-bg-primary shadow-[0_0_10px_rgba(0,212,170,0.5)]" />

                <div className="card-dark p-6 hover:border-accent/30 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-accent/10 text-accent">
                        <FiBriefcase size={18} />
                      </div>
                      <div>
                        <h3 className="text-text-primary font-bold text-lg">{entry.company}</h3>
                        <span className="text-accent text-sm font-medium">{entry.role}</span>
                      </div>
                    </div>
                    <span className="text-text-muted text-sm bg-bg-card px-3 py-1 rounded-full border border-white/5 whitespace-nowrap self-start sm:self-auto">
                      {entry.period}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {entry.bullets.map((bullet, j) => (
                      <li key={j} className="flex items-start gap-2 text-text-muted text-sm">
                        <span className="text-accent mt-1 flex-shrink-0">▹</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
