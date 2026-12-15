import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, FileText, User } from 'lucide-react'
import profileImg from '../assets/profile.jpg'
import resumePdf from '../assets/resume.pdf'

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-10 relative overflow-hidden"
    >
      {/* Background ambient blobs — use MD3 primary at low opacity */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: 'color-mix(in srgb, var(--md-sys-color-primary) 8%, transparent)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--md-sys-color-secondary) 5%, transparent)',
            animationDelay: '2s',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 lg:gap-16"
        >
          {/* Wordings (Left) */}
          <div className="flex-1 text-center md:text-left">
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-on-surface"
            >
              Hi, I&apos;m{' '}
              <span className="text-primary">Guna Chandru</span>
              <br />
              <span className="text-on-surface-variant text-3xl sm:text-4xl lg:text-5xl font-semibold">
                Full-Stack Developer (ECE '27)
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg sm:text-xl text-on-surface-variant mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed"
            >
              I build backend APIs, full stack web applications, and data driven engineering tools backed by strong algorithmic problem solving and hardware software integration experience.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-on-primary text-base font-semibold hover:opacity-90 transition-all duration-200 shadow-md"
              >
                View Projects
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href={resumePdf}
                download="Guna_Chandru_Resume.pdf"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full border text-on-surface text-base font-semibold transition-all duration-200 hover:bg-surface-container"
                style={{ borderColor: 'color-mix(in srgb, var(--md-sys-color-outline-variant) 60%, transparent)' }}
              >
                <FileText className="w-4 h-4" />
                Download Resume
              </a>
            </motion.div>
          </div>

          {/* Avatar (Right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="shrink-0 md:-translate-x-4 lg:-translate-x-6"
          >
            <div className="relative w-52 h-52 sm:w-60 sm:h-60 md:w-68 md:h-68 lg:w-76 lg:h-76 flex items-center justify-center">
              {/* Rotating clipPath synced with the border so the outline flows along the image */}
              <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                  <clipPath id="materialClockClip" clipPathUnits="objectBoundingBox">
                    <motion.path
                      d="M 0.5,0.03 C 0.545,0.03 0.57,0.065 0.615,0.077 C 0.66,0.089 0.702,0.068 0.74,0.09 C 0.778,0.112 0.785,0.155 0.818,0.187 C 0.85,0.22 0.893,0.227 0.915,0.265 C 0.937,0.303 0.916,0.345 0.928,0.39 C 0.94,0.435 0.975,0.46 0.975,0.5 C 0.975,0.54 0.94,0.565 0.928,0.61 C 0.916,0.655 0.937,0.697 0.915,0.735 C 0.893,0.773 0.85,0.78 0.818,0.813 C 0.785,0.845 0.778,0.888 0.74,0.91 C 0.702,0.932 0.66,0.911 0.615,0.923 C 0.57,0.935 0.545,0.97 0.5,0.97 C 0.455,0.97 0.43,0.935 0.385,0.923 C 0.34,0.911 0.298,0.932 0.26,0.91 C 0.222,0.888 0.215,0.845 0.182,0.813 C 0.15,0.78 0.107,0.773 0.085,0.735 C 0.063,0.697 0.084,0.655 0.072,0.61 C 0.06,0.565 0.025,0.54 0.025,0.5 C 0.025,0.46 0.06,0.435 0.072,0.39 C 0.084,0.345 0.063,0.303 0.085,0.265 C 0.107,0.227 0.15,0.22 0.182,0.187 C 0.215,0.155 0.222,0.112 0.26,0.09 C 0.298,0.068 0.34,0.089 0.385,0.077 C 0.43,0.065 0.455,0.03 0.5,0.03 Z"
                      style={{ transformOrigin: '0.5px 0.5px' }}
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
                    />
                  </clipPath>
                </defs>
              </svg>

              {/* Spinning Material You 12-lobe scalloped analog clock widget outline */}
              <motion.svg
                viewBox="0 0 200 200"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
                className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-xl"
                aria-hidden="true"
              >
                <path
                  d="M 100,6 C 109,6 114,13 123,15.4 C 132,17.8 140.4,13.6 148,18 C 155.6,22.4 157,31 163.6,37.4 C 170,44 178.6,45.4 183,53 C 187.4,60.6 183.2,69 185.6,78 C 188,87 195,92 195,100 C 195,108 188,113 185.6,122 C 183.2,131 187.4,139.4 183,147 C 178.6,154.6 170,156 163.6,162.6 C 157,169 155.6,177.6 148,182 C 140.4,186.4 132,182.2 123,184.6 C 114,187 109,194 100,194 C 91,194 86,187 77,184.6 C 68,182.2 59.6,186.4 52,182 C 44.4,177.6 43,169 36.4,162.6 C 30,156 21.4,154.6 17,147 C 12.6,139.4 16.8,131 14.4,122 C 12,113 5,108 5,100 C 5,92 12,87 14.4,78 C 16.8,69 12.6,60.6 17,53 C 21.4,45.4 30,44 36.4,37.4 C 43,31 44.4,22.4 52,18 C 59.6,13.6 68,17.8 77,15.4 C 86,13 91,6 100,6 Z"
                  fill="none"
                  stroke="color-mix(in srgb, var(--md-sys-color-primary) 55%, var(--md-sys-color-outline-variant))"
                  strokeWidth="3.5"
                />
              </motion.svg>

              <div
                className="w-full h-full flex items-center justify-center overflow-hidden"
                style={{
                  clipPath: 'url(#materialClockClip)',
                  backgroundColor: 'color-mix(in srgb, var(--md-sys-color-surface-container-high) 100%, transparent)',
                }}
              >
                <img
                  src={profileImg}
                  alt="Guna Chandru"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.nextElementSibling.style.display = 'flex'
                  }}
                />
                <div className="w-full h-full items-center justify-center hidden">
                  <User className="w-16 h-16 text-on-surface-variant" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
