import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Code2, GaugeIcon, Tractor, ShieldAlert } from 'lucide-react'

const projects = [
  {
    title: 'Elder Fall Detection System',
    description: 'Flutter & ESP32-based real-time fall detection system with location tracking and emergency alerts',
    Icon: ShieldAlert,
    tags: ['Flutter', 'ESP32', 'Firebase'],
    demo: 'https://github.com/gchan57/hack302026',
    code: 'https://github.com/gchan57/hack302026',
  },
  {
    title: 'Coolant Dashboard',
    description: 'IoT-based Coolant Dashboard which monitors Coolant abnormalities in Real-time',
    Icon: GaugeIcon,
    tags: ['ESP32', 'React', 'Firebase'],
    demo: 'https://coolantdashm.netlify.app/',
    code: 'https://github.com/gchan57/mcetweb1',
  },
  {
    title: 'Agro-Smart',
    description: 'Aimed to help Farmers in Hilly Region to achieve Efficient Yield',
    Icon: Tractor,
    tags: ['ESP32', 'Flutter', 'Firebase', 'ngrok'],
    demo: 'https://github.com/gchan57/nepro',
    code: 'https://github.com/gchan57/nepro',
  },
]

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="w-full max-w-5xl mx-auto px-6">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-on-surface">Projects</h2>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            A selection of hardware-software integrated projects I&apos;ve built
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(({ title, description, Icon, tags, demo, code }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl p-6 flex flex-col glass-bg border glass-border hover:glass-bg-deep transition-all duration-300 group"
            >
              {/* Glass tint overlay */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl glass-tint-header opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
              {/* Ambient glow corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"
                style={{ backgroundColor: 'color-mix(in srgb, var(--md-sys-color-primary) 10%, transparent)' }}
              />

              <div className="relative flex flex-col flex-1">
                {/* Icon badge */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: 'color-mix(in srgb, var(--md-sys-color-primary) 12%, transparent)' }}
                >
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-2 text-on-surface">{title}</h3>
                <p className="text-sm text-on-surface-variant mb-4 flex-1">{description}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-xs font-medium text-primary"
                      style={{ backgroundColor: 'color-mix(in srgb, var(--md-sys-color-primary) 10%, transparent)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold border glass-border text-on-surface hover:text-primary hover:bg-primary/[0.08] transition-all duration-200"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Demo
                  </a>
                  <a
                    href={code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold border glass-border text-on-surface hover:text-primary hover:bg-primary/[0.08] transition-all duration-200"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
