import React from 'react'
import { motion } from 'framer-motion'
import { Globe, Code2, Cpu, BookOpen } from 'lucide-react'

const skills = [
  { name: 'TypeScript',            category: 'Languages'           },
  { name: 'JavaScript (ES6+)',     category: 'Languages'           },
  { name: 'Java',                  category: 'Languages'           },
  { name: 'Python',                category: 'Languages'           },
  { name: 'SQL',                   category: 'Languages'           },
  { name: 'C',                     category: 'Languages'           },
  { name: 'React.js',              category: 'Frontend'            },
  { name: 'Next.js',               category: 'Frontend'            },
  { name: 'Tailwind CSS',          category: 'Frontend'            },
  { name: 'HTML5',                 category: 'Frontend'            },
  { name: 'CSS3',                  category: 'Frontend'            },
  { name: 'Node.js',               category: 'Backend & Databases' },
  { name: 'Express.js',            category: 'Backend & Databases' },
  
  { name: 'MongoDB',               category: 'Backend & Databases' },
  { name: 'Firebase',              category: 'Backend & Databases' },
  { name: 'ESP32',                 category: 'Embedded'            },
  { name: 'STM32',                 category: 'Embedded'            },
  { name: 'Arduino',               category: 'Embedded'            },
]

const highlights = [
  {
    Icon: Globe,
    title: 'Full-Stack Web Engineering',
    description: 'Building typesafe REST APIs and responsive web applications with React, Node.js, Express',
  },
  {
    Icon: Code2,
    title: 'Algorithmic Problem Solving',
    description: 'Practicing data structures and algorithms across LeetCode, TopCoder, and competitive hackathons.',
  },
  {
    Icon: Cpu,
    title: 'Hardware-Software Integration',
    description: 'Connecting microcontrollers (ESP32, STM32) to real-time web and mobile dashboards.',
  },
  {
    Icon: BookOpen,
    title: 'Continuous Learning',
    description: 'Always exploring new technologies and improving my skillset.',
  },
]

export const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="w-full max-w-5xl mx-auto px-6">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-on-surface">About Me</h2>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
          Building reliable software systems from the backend up.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Bio card — glass treatment */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl p-8 glass-bg border glass-border"
          >
            {/* Tint overlay */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl glass-tint-header opacity-60" />
            <div className="relative">
              <h3 className="text-xl font-semibold mb-4 text-on-surface">My Journey</h3>
              <div className="space-y-4 text-on-surface-variant leading-relaxed">
                <p>
                  Studying Electronics and Communication Engineering at Kongu Engineering College gave me a strong foundation in how systems work at the hardware level, which naturally led me into software engineering.
                </p>
                <p>
                  Today, I focus on full stack web development, relational data modeling, and applied AI workflows using TypeScript, Node.js, React, and Java.  I care about writing clean, testable code that solves a clear problem.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlight cards grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {highlights.map(({ Icon, title, description }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-2xl p-6 glass-bg border glass-border hover:glass-bg-deep transition-all duration-300 group"
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl glass-tint-header opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
                <div className="relative">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: 'color-mix(in srgb, var(--md-sys-color-primary) 12%, transparent)' }}
                  >
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2 text-on-surface">{title}</h4>
                  <p className="text-sm text-on-surface-variant">{description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Skills chips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-xl font-semibold text-center mb-8 text-on-surface">
            Tools &amp; Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="px-4 py-1.5 rounded-full text-sm font-medium border glass-border text-on-surface-variant hover:text-primary transition-colors duration-200"
                style={{ backgroundColor: 'color-mix(in srgb, var(--md-sys-color-surface-container) 70%, transparent)' }}
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
