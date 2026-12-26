import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const KEY = 'parakh.theme'
const EVENT = 'parakh:theme'
const META: Record<Theme, string> = { light: '#F3EDE3', dark: '#14120F' }
const dark = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches

function stored(): Theme | null {
  try {
    const t = localStorage.getItem(KEY)
    return t === 'light' || t === 'dark' ? t : null
  } catch {
    return null
  }
}

/** The reader's choice, or the device's setting until they make one. */
export function currentTheme(): Theme {
  if (typeof document !== 'undefined') {
    const t = document.documentElement.dataset.theme
    if (t === 'light' || t === 'dark') return t
  }
  return stored() ?? (dark() ? 'dark' : 'light')
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', META[theme])
  window.dispatchEvent(new Event(EVENT))
}

/** Remember the choice on this device and repaint everything, charts included. */
export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // Private mode: the choice lasts for this visit only.
  }
  apply(theme)
}

/** Calls `onChange` when the theme changes, by the toggle or (until the reader picks) the device. */
export function onThemeChange(onChange: () => void) {
  const media = window.matchMedia?.('(prefers-color-scheme: dark)')
  const follow = () => {
    if (!stored()) apply(media?.matches ? 'dark' : 'light')
  }
  window.addEventListener(EVENT, onChange)
  media?.addEventListener('change', follow)
  return () => {
    window.removeEventListener(EVENT, onChange)
    media?.removeEventListener('change', follow)
  }
}

export function useTheme(): Theme {
  return useSyncExternalStore(onThemeChange, currentTheme, () => 'light')
}
