'use client'

import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import { personal } from '@/data/portfolio'

export default function Contact() {
  const contactItems = [
    {
      icon: FiMail,
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
    },
    {
      icon: FiGithub,
      label: 'GitHub',
      value: 'PhamDuy204',
      href: personal.github,
    },
    {
      icon: FiLinkedin,
      label: 'LinkedIn',
      value: 'phamdinhanhduy',
      href: personal.linkedin,
    },
  ]

  return (
    <section id="contact" className="py-24 px-6 bg-bg-card/20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-2">Contact</p>
          <h2 className="section-title">Want to connect?</h2>
          <p className="section-subtitle">Reach out here</p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-16">
          {contactItems.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, borderColor: '#00d4aa' }}
              className="card-dark p-6 flex flex-col items-center gap-4 text-center group"
            >
              <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-bg-primary transition-colors duration-300">
                <item.icon size={24} />
              </div>
              <div>
                <p className="text-text-muted text-xs font-medium uppercase tracking-widest mb-1">
                  {item.label}
                </p>
                <p className="text-text-primary text-sm font-medium group-hover:text-accent transition-colors">
                  {item.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center border-t border-white/5 pt-8"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-text-muted text-sm mb-4">
            <span>📧 {personal.email}</span>
            <span className="hidden sm:block text-white/20">·</span>
            <span>📱 {personal.phone}</span>
          </div>
          <p className="text-text-muted text-xs">
            © {new Date().getFullYear()} {personal.name}. Built with Next.js & Tailwind CSS.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
