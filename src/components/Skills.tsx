'use client'

import { motion } from 'framer-motion'
import * as SiIcons from 'react-icons/si'
import { FaRobot } from 'react-icons/fa'
import { skills } from '@/data/portfolio'

function SkillIcon({ iconName, color }: { iconName: string; color: string }) {
  const IconComponent = (SiIcons as Record<string, React.ComponentType<{ size?: number; color?: string }>>)[iconName]
  if (!IconComponent) return <FaRobot size={32} color={color} />
  return <IconComponent size={32} color={color} />
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-2">Skills</p>
          <h2 className="section-title">Curious about me?</h2>
          <p className="section-subtitle">Here&apos;s what I work with:</p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -6, borderColor: '#00d4aa' }}
              className="card-dark p-4 flex flex-col items-center justify-center gap-3 cursor-default"
            >
              <SkillIcon iconName={skill.iconName} color={skill.color} />
              <span className="text-text-muted text-xs font-medium text-center leading-tight">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
