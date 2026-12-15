import React, { useEffect, useState } from 'react'

// Newton's Cradle loader — pure CSS animation, no styled-components dependency.
// Colors use MD3 CSS variables so it adapts to theme changes automatically.
const Loader = () => {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-6 transition-colors duration-300"
      style={{ backgroundColor: 'var(--md-sys-color-background)' }}
    >
      {/* Newton's Cradle */}
      <div className="newtons-cradle">
        <div className="newtons-cradle__dot" />
        <div className="newtons-cradle__dot" />
        <div className="newtons-cradle__dot" />
        <div className="newtons-cradle__dot" />
      </div>

      {/* Brand label */}
      <p
        className="text-sm font-semibold tracking-widest uppercase"
        style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
      >
        Guna&apos;s Portfolio
      </p>

      <style>{`
        .newtons-cradle {
          --uib-size: 56px;
          --uib-speed: 1.2s;
          --uib-color: var(--md-sys-color-primary);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: var(--uib-size);
          height: var(--uib-size);
        }

        .newtons-cradle__dot {
          position: relative;
          display: flex;
          align-items: center;
          height: 100%;
          width: 25%;
          transform-origin: center top;
        }

        .newtons-cradle__dot::after {
          content: '';
          display: block;
          width: 100%;
          height: 25%;
          border-radius: 50%;
          background-color: var(--uib-color);
        }

        .newtons-cradle__dot:first-child {
          animation: nc-swing var(--uib-speed) linear infinite;
        }

        .newtons-cradle__dot:last-child {
          animation: nc-swing2 var(--uib-speed) linear infinite;
        }

        @keyframes nc-swing {
          0%  { transform: rotate(0deg);   animation-timing-function: ease-out; }
          25% { transform: rotate(70deg);  animation-timing-function: ease-in;  }
          50% { transform: rotate(0deg);   animation-timing-function: linear;   }
        }

        @keyframes nc-swing2 {
          0%  { transform: rotate(0deg);   animation-timing-function: linear;   }
          50% { transform: rotate(0deg);   animation-timing-function: ease-out; }
          75% { transform: rotate(-70deg); animation-timing-function: ease-in;  }
        }
      `}</style>
    </div>
  )
}

export default Loader
