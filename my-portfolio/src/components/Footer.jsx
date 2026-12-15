import React from 'react'

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/gchan57",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
  },
  {
    name: "freeCodeCamp",
    url: "https://www.freecodecamp.org/gunachandru",
    icon: (
      <img
        src="https://cdn.simpleicons.org/freecodecamp/currentColor"
        alt="freeCodeCamp"
        className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors duration-200"
      />
    ),
  },
  {
    name: "Duolingo",
    url: "https://www.duolingo.com/profile/Gchan57",
    icon: (
      <img
        src="https://cdn.simpleicons.org/duolingo"
        alt="Duolingo"
        className="w-5 h-5 filter grayscale brightness-90 contrast-125 group-hover:grayscale-0 transition-all duration-200"
      />
    ),
  },
  {
    name: "Chess.com",
    url: "https://www.chess.com/member/gunachandru",
    icon: (
      <img
        src="https://cdn.simpleicons.org/chessdotcom"
        alt="Chess.com"
        className="w-5 h-5 text-on-surface-variant group-hover:text-primary opacity-70 group-hover:opacity-100 transition-all duration-200 dark:invert"
      />
    ),
  },
  {
    name: "Instagram",
    url: "https://instagram.com/_gchan57",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/>
      </svg>
    ),
  },
  {
    name: "Mail",
    url: "mailto:tgunachandru@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
]

export const Footer = () => {
  return (
    <footer className={[
      'relative overflow-hidden',
      // glass-bg-footer uses color-mix() directly on --md-sys-color-surface-container
      // so the warm HCT amber/charcoal tones are always visible in the glass
      'glass-bg-footer backdrop-blur-md',
      // glass-border = color-mix(outline-variant 30%, transparent)
      'border-t glass-border',
      'rounded-t-3xl',
      'w-full py-5',
      'transition-all duration-300',
    ].join(' ')}>

      {/* ── HCT gradient tint overlay ──────────────────────────────────── */}
      {/* glass-tint-footer mirrors header but reversed (secondary → primary) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-t-3xl glass-tint-footer opacity-90"
      />

      {/* ── Content row ─────────────────────────────────────────────────── */}
      <div className="relative max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">

        {/* Copyright */}
        <p className="font-medium">
          © {new Date().getFullYear()} Guna Chandru. All rights reserved.
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-5">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-on-surface-variant hover:text-primary transition-colors duration-200 block"
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>

      </div>
    </footer>
  )
}
