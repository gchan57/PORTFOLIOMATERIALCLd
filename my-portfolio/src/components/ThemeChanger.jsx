import React, { useState, useLayoutEffect, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { hctFromHex, hexFromHct } from '../utils/material-color-helpers'
import { changeColor } from '../utils/theme'
import { Slider, IconButton, Icon, PopoverMenu, Label, SegmentedButton, SegmentedButtonSet } from 'actify'

export const ThemeChanger = () => {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [hue, setHue] = useState(349)
  const [chroma, setChroma] = useState(28)
  const [tone, setTone] = useState(82)
  const [hexColor, setHexColor] = useState('#F7B6C5')

  useLayoutEffect(() => {
    const isDark = theme === 'dark'
    const computedHex = hexFromHct(hue, chroma, tone)
    setHexColor(computedHex)
    changeColor(computedHex, isDark)

    // Sync browser tab / taskbar favicon with current MD3 theme colors
    const styles = getComputedStyle(document.documentElement)
    const primary = styles.getPropertyValue('--md-sys-color-primary').trim() || computedHex
    const bg = styles.getPropertyValue('--md-sys-color-surface-container-high').trim() || (isDark ? '#1c1b1f' : '#f4eff4')
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="${bg}"/><text x="50%" y="53%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif" font-size="38" font-weight="700" fill="${primary}">G</text></svg>`
    const iconLink = document.querySelector("link[rel='icon']")
    if (iconLink) {
      iconLink.href = `data:image/svg+xml,${encodeURIComponent(svg)}`
    }
  }, [hue, chroma, tone, theme])

  const handleHexInput = (e) => {
    const color = e.target.value
    setHexColor(color)
    const hct = hctFromHex(color)
    setHue(hct.hue)
    setChroma(hct.chroma)
    setTone(hct.tone)
  }

  return (
    <div className="relative">
      <IconButton onPress={() => setOpen(!open)}>
        <Icon>palette</Icon>
      </IconButton>

      {/*
        Glass dropdown:
        - The CSS in index.css ([class*="menu-module_menu"] / [class*="menu-module_items"])
          applies backdrop-blur + border + glass bg to the actify popup shell.
        - --md-menu-container-color is set to transparent so our CSS override wins.
        - --md-menu-container-shape controls border-radius (16px → rounded-2xl).
      */}
      <PopoverMenu
        open={open}
        setOpen={setOpen}
        style={{
          right: '0px',
          // Shape token — controls rounded corners of the menu shell
          '--md-menu-container-shape': '16px',
          // Override actify's solid bg so our glass CSS takes full effect
          '--md-menu-container-color': 'transparent',
        }}
      >
        {/* ── Inner content wrapper ────────────────────────────────────── */}
        {/* position:relative so the tint overlay clips inside the popup   */}
        <div className="relative flex flex-col w-64 p-4 gap-4 text-on-surface overflow-hidden">

          {/* ── HCT gradient tint overlay (identical to header scrolled state) ── */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 glass-tint-header opacity-100"
          />

          {/* ── All controls sit above the tint (relative z) ──────────── */}
          <h3 className="relative font-semibold text-base text-on-surface">
            Theme Selector
          </h3>

          {/* Base colour picker row — plain surface-container-low, no second glass layer */}
          <div className="relative flex items-center justify-between p-2 rounded-3xl bg-surface-container-low border border-outline-variant/40">
            <Label htmlFor="picker" className="text-xs font-medium">
              Base Color
            </Label>
            <input
              id="picker"
              type="color"
              value={hexColor}
              onChange={handleHexInput}
              className="w-8 h-8 cursor-pointer rounded border-none bg-transparent"
            />
          </div>

          {/* HCT sliders */}
          <div className="relative flex flex-col gap-3">
            <div>
              <Label className="text-xs font-medium block mb-1">
                Hue ({Math.round(hue)}°)
              </Label>
              <Slider value={hue} maxValue={360} aria-label="hue" onChange={(v) => setHue(Number(v))} />
            </div>
            <div>
              <Label className="text-xs font-medium block mb-1">
                Chroma ({Math.round(chroma)})
              </Label>
              <Slider value={chroma} maxValue={150} aria-label="chroma" onChange={(v) => setChroma(Number(v))} />
            </div>
            <div>
              <Label className="text-xs font-medium block mb-1">
                Tone ({Math.round(tone)})
              </Label>
              <Slider value={tone} maxValue={100} aria-label="tone" onChange={(v) => setTone(Number(v))} />
            </div>
          </div>

          {/* Dark / Light toggle */}
          <SegmentedButtonSet className="relative w-full">
            <div className="grid grid-cols-2 h-9 w-full">
              <SegmentedButton
                className="rounded-l-full"
                icon={<Icon>dark_mode</Icon>}
                selected={theme === 'dark'}
                onPress={() => setTheme('dark')}
              />
              <SegmentedButton
                className="rounded-r-full"
                icon={<Icon>light_mode</Icon>}
                selected={theme === 'light'}
                onPress={() => setTheme('light')}
              />
            </div>
          </SegmentedButtonSet>

        </div>
      </PopoverMenu>
    </div>
  )
}