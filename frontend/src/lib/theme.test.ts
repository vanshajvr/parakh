import { afterEach, describe, expect, it, vi } from 'vitest'
import { currentTheme, onThemeChange, setTheme } from './theme'

describe('theme', () => {
  afterEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
  })

  it('remembers the reader’s choice and tells listeners', () => {
    const listener = vi.fn()
    const stop = onThemeChange(listener)
    setTheme('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('parakh.theme')).toBe('dark')
    expect(currentTheme()).toBe('dark')
    expect(listener).toHaveBeenCalledTimes(1)
    stop()
    setTheme('light')
    expect(currentTheme()).toBe('light')
    expect(listener).toHaveBeenCalledTimes(1)
  })
})
