import React from 'react'
import { motion } from 'framer-motion'
import { Award, Medal, Star, Trophy } from 'lucide-react'

const achievements = [
  {
    Icon: Star,
    title: '30hrs Hackathon',
    description: 'Third Prize – 30hrs Hackathon (Department Level)',
    date: '2026',
  },
  {
    Icon: Trophy,
    title: 'Programming',
    description: 'Secured 5th Position at TopCoder',
    date: '2025',
  },
  {
    Icon: Medal,
    title: 'Hackathon Winner',
    description: 'Secured 4th Position at Sakthi Hackathon 1.0',
    date: '2025',
  },
  
  {
    Icon: Award,
    title: 'Paper Presentations',
    description: 'Secured 2nd Position at IEEE Technical Symposium',
    date: '2025',
  },
]

export const AchievementsSection = () => {
  return (
    <section
      id="achievements"
      className="py-24 relative"
      style={{ backgroundColor: 'color-mix(in srgb, var(--md-sys-color-surface-container-low) 40%, transparent)' }}
    >
      <div className="w-full max-w-5xl mx-auto px-6">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-on-surface">Achievements</h2>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            Milestones and recognitions along my journey
          </p>
        </motion.div>

        {/* Achievement cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map(({ Icon, title, description, date }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl p-6 text-center glass-bg border glass-border hover:glass-bg-deep transition-all duration-300 group"
            >
              {/* Glass tint */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl glass-tint-footer opacity-50 group-hover:opacity-80 transition-opacity duration-300" />

              <div className="relative">
                {/* Icon badge */}
                <div
                  className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: 'color-mix(in srgb, var(--md-sys-color-primary) 12%, transparent)' }}
                >
                  <Icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="font-semibold mb-2 text-on-surface">{title}</h3>
                <p className="text-sm text-on-surface-variant mb-3 leading-relaxed">{description}</p>
                <span className="text-xs font-semibold text-primary">{date}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
