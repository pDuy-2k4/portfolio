'use client'

import { motion } from 'framer-motion'
import * as SiIcons from 'react-icons/si'
import { FaRobot } from 'react-icons/fa'
import { skills } from '@/data/portfolio'

function SkillIcon({ iconName, color }: { iconName: string; color: string }) {
  const IconComponent = (SiIcons as Record<string, React.ComponentType<{ size?: number; color?: string }>>)[iconName]
  if (!IconComponent) return <FaRobot size={36} color={color} />
  return <IconComponent size={36} color={color} />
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
          className="text-center mb-16"
        >
          <h2 className="text-xl md:text-2xl font-bold text-text-primary">
            The skills, tools and technologies I am really good at:
          </h2>
        </motion.div>

        {/* Grid - matching template's wider grid with just icons + labels */}
        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-x-8 gap-y-10 max-w-4xl mx-auto">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -6, scale: 1.08 }}
              className="flex flex-col items-center justify-center gap-2 cursor-default group"
            >
              <div className="transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(0,212,170,0.4)]">
                <SkillIcon iconName={skill.iconName} color={skill.color} />
              </div>
              <span className="text-text-muted text-[11px] font-medium text-center leading-tight group-hover:text-text-primary transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
