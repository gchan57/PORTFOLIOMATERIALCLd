import React, { useState, useEffect } from 'react'
import { Spacer } from 'actify'
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react'
import { ThemeChanger } from './ThemeChanger'

const NAV_ITEMS = [
  { label: 'About',        href: '#about'        },
  { label: 'Connect',      href: '#profile'      },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Projects',     href: '#projects'     },
]

function NavIslandLink({ label, href, index, total, progress, isActive }) {
  const mid = (total - 1) / 2
  const stagger = Math.abs(index - mid) * 0.05
  const start = Math.min(0.45, 0.14 + stagger)
  const end = Math.min(0.95, start + 0.55)

  const localT = useTransform(progress, [start, end], [0, 1], { clamp: true })
  const x = useTransform(progress, [0, 1], [0, (index - mid) * 7])
  const y = useTransform(progress, [0, 0.45, 1], [0, index % 2 === 0 ? -3 : 3, 0])
  const scale = useTransform(progress, [0, 0.4, 1], [1, 1.02, 0.98])
  const surfaceOpacity = useTransform(localT, [0, 1], [0, 1])

  return (
    <motion.a
      href={href}
      style={{ x, y, scale }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={[
        'relative pointer-events-auto px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-200',
        isActive
          ? 'text-primary bg-primary/[0.12]'
          : 'text-on-surface-variant hover:text-on-surface hover:bg-primary/[0.08]',
      ].join(' ')}
    >
      {/* Individual floating glass surface that forms on scroll */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: surfaceOpacity }}
        className="pointer-events-none absolute inset-0 -z-10 rounded-full glass-bg-deep backdrop-blur-lg border glass-border glass-shadow"
      />
      {label}
    </motion.a>
  )
}

export default function Header() {
  const [activeSection, setActiveSection] = useState('about')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  // Continuous scroll progress (0 at top -> 1 at 180px) with spring physics
  const rawProgress = useTransform(scrollY, [0, 180], [0, 1], { clamp: true })
  const progress = useSpring(rawProgress, { stiffness: 220, damping: 26, mass: 0.8 })

  // Enclosing unified navbar surface: stretches organically then dissolves
  const headerTop = useTransform(progress, [0, 1], [0, 10])
  const barOpacity = useTransform(progress, [0.12, 0.62], [1, 0], { clamp: true })
  const barScaleX = useTransform(progress, [0, 0.28, 0.65], [1, 1.018, 0.99])
  const barScaleY = useTransform(progress, [0, 0.3, 0.7], [1, 0.94, 0.88])

  // Logo island transforms
  const logoX = useTransform(progress, [0, 1], [0, -10])
  const logoY = useTransform(progress, [0, 0.45, 1], [0, -2, 0])
  const logoScale = useTransform(progress, [0, 0.4, 1], [1, 1.02, 0.98])
  const logoSurfaceOpacity = useTransform(progress, [0.18, 0.72], [0, 1], { clamp: true })

  // CTA (ThemeChanger) island transforms
  const ctaX = useTransform(progress, [0, 1], [0, 10])
  const ctaY = useTransform(progress, [0, 0.45, 1], [0, -2, 0])
  const ctaScale = useTransform(progress, [0, 0.4, 1], [1, 1.02, 0.98])
  const ctaSurfaceOpacity = useTransform(progress, [0.18, 0.72], [0, 1], { clamp: true })

  // Scroll-spy for active section
  useEffect(() => {
    const updateActive = () => {
      const scrollPos = window.scrollY + 140
      const sections = NAV_ITEMS
        .map((item) => document.querySelector(item.href))
        .filter(Boolean)

      if (sections.length === 0) return

      let currentId = sections[0].id
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        currentId = sections[sections.length - 1].id
      }
      setActiveSection(currentId)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  return (
    <motion.header
      style={{ top: headerTop }}
      className="fixed inset-x-0 z-50 h-14 px-4 sm:px-6 flex items-center pointer-events-none"
    >
      {/* ── Unified enclosing navbar surface (dissolves as islands separate) ── */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: barOpacity, scaleX: barScaleX, scaleY: barScaleY }}
        className="pointer-events-none absolute inset-0 rounded-b-2xl glass-bg backdrop-blur-md border-b glass-border-subtle overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 rounded-b-2xl glass-tint-header opacity-75" />
      </motion.div>

      {/* ── Inner nav row ─────────────────────────────────────────────────── */}
      <div className="relative flex items-center w-full max-w-7xl mx-auto">

        {/* Brand — detaches into its own floating island */}
        <motion.a
          href="/"
          style={{ x: logoX, y: logoY, scale: logoScale }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="relative pointer-events-auto flex items-center gap-2 select-none group px-3 py-1.5 rounded-full"
        >
          <motion.span
            aria-hidden="true"
            style={{ opacity: logoSurfaceOpacity }}
            className="pointer-events-none absolute inset-0 -z-10 rounded-full glass-bg-deep backdrop-blur-lg border glass-border glass-shadow"
          />
          <span className="w-2.5 h-2.5 rounded-full bg-primary transition-transform duration-300 group-hover:scale-125" />
          <span className="text-lg font-bold tracking-tight text-on-surface transition-colors duration-300 group-hover:text-primary">
            GUNA&apos;S PORTFOLIO
          </span>
        </motion.a>

        <Spacer />

        {/* Nav links — each link separates into its own floating pill */}
        <nav className="hidden sm:flex items-center gap-1.5 mr-3">
          {NAV_ITEMS.map(({ label, href }, index) => (
            <NavIslandLink
              key={label}
              label={label}
              href={href}
              index={index}
              total={NAV_ITEMS.length}
              progress={progress}
              isActive={activeSection === href.slice(1)}
            />
          ))}
        </nav>

        {/* Theme palette picker & mobile menu button — detaches into its own floating island */}
        <motion.div
          style={{ x: ctaX, y: ctaY, scale: ctaScale }}
          className="relative pointer-events-auto flex items-center gap-1 rounded-full p-0.5"
        >
          <motion.span
            aria-hidden="true"
            style={{ opacity: ctaSurfaceOpacity }}
            className="pointer-events-none absolute inset-0 -z-10 rounded-full glass-bg-deep backdrop-blur-lg border glass-border glass-shadow"
          />
          <ThemeChanger />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-primary/[0.08] transition-colors duration-200"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </motion.div>
      </div>

      {/* ── Mobile menu dropdown ───────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="sm:hidden pointer-events-auto absolute top-16 inset-x-4 rounded-2xl glass-bg-deep backdrop-blur-xl border glass-border glass-shadow p-2 flex flex-col gap-1"
          >
            {NAV_ITEMS.map(({ label, href }) => {
              const isActive = activeSection === href.slice(1)
              return (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={[
                    'px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200',
                    isActive
                      ? 'text-primary bg-primary/[0.12]'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-primary/[0.08]',
                  ].join(' ')}
                >
                  {label}
                </a>
              )
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
