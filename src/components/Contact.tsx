'use client'

import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiGithub, FiLinkedin } from 'react-icons/fi'
import { personal } from '@/data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
            What&apos;s next? Feel free to reach out to me if you&apos;re looking for a developer, have a query, or simply want to connect.
          </h2>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col items-center gap-6 mb-12"
        >
          {/* Email */}
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-3 text-text-primary hover:text-accent transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-bg-primary transition-all duration-300">
              <FiMail size={18} />
            </div>
            <span className="text-xl md:text-2xl font-semibold">{personal.email}</span>
          </a>

          {/* Phone */}
          <a
            href={`tel:${personal.phone.replace(/[^+\d]/g, '')}`}
            className="flex items-center gap-3 text-text-primary hover:text-accent transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-bg-primary transition-all duration-300">
              <FiPhone size={18} />
            </div>
            <span className="text-xl md:text-2xl font-semibold">{personal.phone}</span>
          </a>
        </motion.div>

        {/* "You may also find me on" */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="text-center mb-8"
        >
          <p className="text-text-muted text-sm mb-4">
            You may also find me on these platforms!
          </p>
          <div className="flex items-center justify-center gap-4">
            <motion.a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-bg-card border border-border-subtle text-text-muted hover:text-accent hover:border-accent/50 transition-all duration-300"
              aria-label="GitHub"
            >
              <FiGithub size={22} />
            </motion.a>
            <motion.a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-bg-card border border-border-subtle text-text-muted hover:text-accent hover:border-accent/50 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={22} />
            </motion.a>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center border-t border-border-subtle pt-8 mt-16"
        >
          <p className="text-text-dim text-xs">
            © {new Date().getFullYear()} | Designed and coded with ❤️ by {personal.name}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
