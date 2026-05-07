'use client'

import { motion } from 'framer-motion'
import { FiBookOpen, FiAward } from 'react-icons/fi'
import { personal, education, aboutBullets } from '@/data/portfolio'

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className="section-badge">About me</span>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            Curious about me? Here you have it:
          </h2>
        </motion.div>

        {/* Bio Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto space-y-5"
        >
          {personal.detailedBio.split('\n\n').map((paragraph, i) => (
            <p key={i} className="text-text-muted text-base leading-relaxed">
              {paragraph}
            </p>
          ))}

          {/* Quick facts */}
          <div className="pt-4">
            <p className="text-text-primary font-medium mb-4">
              Finally, some quick facts about me:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {aboutBullets.map((bullet, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  <span className="text-text-muted text-sm">{bullet}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Availability note */}
          <p className="text-text-muted text-sm pt-2">
            One last thing, I&apos;m available for freelance or remote work, so feel free to reach out and say
            hello! I promise I don&apos;t bite 😄
          </p>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <div className="card-dark p-6 flex flex-col sm:flex-row items-start gap-5">
            <div className="p-3 rounded-xl bg-accent/10 text-accent flex-shrink-0">
              <FiBookOpen size={24} />
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-text-primary font-bold text-lg">{education.school}</h3>
                  <p className="text-accent text-sm font-medium">Major: {education.major}</p>
                </div>
                <span className="text-text-muted text-sm bg-bg-primary/50 px-3 py-1 rounded-full border border-border-subtle whitespace-nowrap self-start sm:self-auto">
                  {education.period}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
                <span className="flex items-center gap-1.5">
                  <FiAward className="text-accent" size={14} />
                  GPA: <span className="text-text-primary font-medium">{education.gpa}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <FiAward className="text-accent" size={14} />
                  Thesis: <span className="text-text-primary font-medium">{education.thesis}</span>
                </span>
                <span className="text-text-dim">📍 {education.location}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
