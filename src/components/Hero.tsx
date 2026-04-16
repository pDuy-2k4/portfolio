'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { personal } from '@/data/portfolio'

export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center pt-16 pb-20 px-6"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col gap-6"
        >
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-3">
              Hi, I&apos;m {personal.displayName} 👋
            </h1>
            <p className="text-xl md:text-2xl text-accent font-semibold">
              {personal.title}
            </p>
          </div>

          <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-lg">
            {personal.summary}
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <motion.a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-bg-card border border-white/10 text-text-muted hover:text-accent hover:border-accent/50 transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={20} />
            </motion.a>
            <motion.a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-bg-card border border-white/10 text-text-muted hover:text-accent hover:border-accent/50 transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={20} />
            </motion.a>
            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-bg-card border border-white/10 text-text-muted hover:text-accent hover:border-accent/50 transition-colors"
              aria-label="Email"
            >
              <FiMail size={20} />
            </motion.a>

            <motion.a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="ml-2 px-6 py-3 bg-accent text-bg-primary font-semibold rounded-xl text-sm hover:bg-accent/90 transition-colors"
            >
              View Projects
            </motion.a>
          </div>

          {/* Location */}
          <p className="text-text-muted text-sm flex items-center gap-2">
            <span className="text-accent">📍</span>
            {personal.location}
          </p>
        </motion.div>

        {/* Right: Photo */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative">
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-2xl bg-accent/20 blur-xl scale-105" />
            {/* Photo frame */}
            <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden border-2 border-accent/50 ring-4 ring-accent/10">
              <Image
                src="/avatar.jpg"
                alt={personal.name}
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
