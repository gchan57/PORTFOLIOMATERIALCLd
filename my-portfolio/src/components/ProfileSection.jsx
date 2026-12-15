import React from 'react'
import { motion } from 'framer-motion'
import { Link2, Code2, Trophy, ExternalLink } from 'lucide-react'

const profiles = [
  {
    name: 'LinkedIn',
    Icon: Link2,
    url: 'https://www.linkedin.com/in/guna-chandru-160501233',
    accent: '#0077B5',
  },
  {
    name: 'LeetCode',
    Icon: Code2,
    url: 'https://leetcode.com/tgunachandru',
    accent: '#FFA116',
  },
  {
    name: 'Codeforces',
    Icon: ExternalLink,
    url: 'https://codeforces.com/profile/gunachandru',
    accent: '#1F8ACB',
  },
]

export const ProfileSection = () => {
  return (
    <section
      id="profile"
      className="py-24 relative"
      style={{ backgroundColor: 'color-mix(in srgb, var(--md-sys-color-surface-container-low) 40%, transparent)' }}
    >
      <div className="w-full max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-on-surface">
            Connect With Me
          </h2>
          <p className="text-on-surface-variant text-lg mb-12">
            Find me on various platforms where I solve problems, compete, and share my
            professional journey. Let&apos;s connect and collaborate!
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            {profiles.map(({ name, Icon, url, accent }, index) => (
              <motion.a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.12 }}
                className="relative overflow-hidden w-16 h-16 rounded-2xl flex items-center justify-center border glass-border glass-bg transition-all duration-200 group"
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl glass-tint-header opacity-60 group-hover:opacity-90 transition-opacity duration-200" />
                <Icon
                  className="relative w-6 h-6 text-on-surface-variant transition-colors duration-200"
                  style={{ '--hover-color': accent }}
                  onMouseEnter={e => e.currentTarget.style.color = accent}
                  onMouseLeave={e => e.currentTarget.style.color = ''}
                />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
