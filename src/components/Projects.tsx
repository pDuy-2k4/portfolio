'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { projects } from '@/data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className="section-badge">Work</span>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary">
            Some of the noteworthy projects I have built:
          </h2>
        </motion.div>

        {/* Projects - Alternating Layout */}
        <div className="space-y-12">
          {projects.map((project, i) => {
            const isEven = i % 2 === 0

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="card-dark overflow-hidden"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 ${
                    isEven ? '' : 'lg:direction-rtl'
                  }`}
                >
                  {/* Image Side */}
                  <div
                    className={`relative h-64 lg:h-auto min-h-[280px] bg-bg-card-hover overflow-hidden group ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      unoptimized
                    />
                    {/* Overlay gradient */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-${
                        isEven ? 'r' : 'l'
                      } from-transparent via-transparent to-bg-card/40 opacity-60 hidden lg:block`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent opacity-40 lg:hidden" />
                  </div>

                  {/* Content Side */}
                  <div
                    className={`p-6 md:p-8 flex flex-col justify-center ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <h3 className="text-text-primary font-bold text-xl mb-3">
                      {project.title}
                    </h3>
                    <p className="text-text-muted text-sm leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <span key={t} className="accent-badge">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Link */}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-text-muted hover:text-accent transition-colors text-sm font-medium w-fit"
                    >
                      <FiGithub size={16} />
                      View on GitHub
                      <FiExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
