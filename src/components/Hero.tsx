'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { HiLocationMarker } from 'react-icons/hi'
import { personal } from '@/data/portfolio'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 pb-20 px-6 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-primary via-bg-secondary/30 to-bg-primary" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/3 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col gap-6"
        >
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-3 leading-tight">
              Hi, I&apos;m {personal.displayName}{' '}
              <motion.span
                className="inline-block"
                animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
              >
                👋
              </motion.span>
            </h1>
            <p className="text-xl md:text-2xl text-accent font-semibold">
              {personal.title}
            </p>
          </div>

          <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-lg">
            {personal.summary}
          </p>

          {/* Info Tags */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
            <span className="flex items-center gap-1.5">
              <HiLocationMarker className="text-accent" size={16} />
              {personal.location}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {personal.availability}
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 mt-2">
            <motion.a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-bg-card border border-border-subtle text-text-muted hover:text-accent hover:border-accent/50 transition-all duration-300"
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
              className="p-3 rounded-xl bg-bg-card border border-border-subtle text-text-muted hover:text-accent hover:border-accent/50 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={20} />
            </motion.a>
            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl bg-bg-card border border-border-subtle text-text-muted hover:text-accent hover:border-accent/50 transition-all duration-300"
              aria-label="Email"
            >
              <FiMail size={20} />
            </motion.a>
          </div>
        </motion.div>

        {/* Right: Photo */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-accent/15 blur-2xl scale-110" />
            {/* Photo frame */}
            <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden border-2 border-accent/40 ring-4 ring-accent/10 shadow-2xl shadow-accent/10">
              <Image
                src="/avatar.jpg"
                alt={personal.name}
                fill
                className="object-cover object-top"
                priority
              />
              {/* Subtle overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/30 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
