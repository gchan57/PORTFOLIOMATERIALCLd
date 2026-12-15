import { themeFromSourceColor, applyMaterialTheme } from './material-color-helpers'

export function changeColor(color, isDark) {
  const theme = themeFromSourceColor(color, isDark)
  applyMaterialTheme(theme)
  localStorage.setItem('seed-color', color)
}