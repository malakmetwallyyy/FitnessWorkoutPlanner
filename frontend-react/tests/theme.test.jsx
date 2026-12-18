import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { useContext } from 'react'

import ThemeProvider, { ThemeContext } from '../src/context/ThemeContext'

// A tiny component that reads the theme and exposes a toggle button
function TestTheme() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  return (
    <div>
      <span data-testid="current-theme">{theme}</span>
      <button data-testid="toggle-theme" onClick={toggleTheme}>
        Toggle theme
      </button>
    </div>
  )
}

function renderWithTheme() {
  return render(
    <ThemeProvider>
      <TestTheme />
    </ThemeProvider>
  )
}

describe('ThemeContext (dark / light mode)', () => {
  beforeEach(() => {
    localStorage.clear()

    // jsdom doesn't implement matchMedia by default
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation(() => ({
        matches: false,
        media: '',
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
  })

  afterEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('light', 'dark')
  })

  it('defaults to light theme with no dark class on <html>', () => {
    renderWithTheme()

    expect(screen.getByTestId('current-theme').textContent).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(document.documentElement.classList.contains('light')).toBe(true)
  })

  it('switches to dark theme, adds the dark class, and persists to localStorage', () => {
    renderWithTheme()

    fireEvent.click(screen.getByTestId('toggle-theme'))

    expect(screen.getByTestId('current-theme').textContent).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(document.documentElement.classList.contains('light')).toBe(false)
    expect(localStorage.getItem('fwp_theme')).toBe('dark')
  })

  it('switches back to light theme and removes the dark class', () => {
    renderWithTheme()

    const toggle = screen.getByTestId('toggle-theme')
    fireEvent.click(toggle)
    fireEvent.click(toggle)

    expect(screen.getByTestId('current-theme').textContent).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('fwp_theme')).toBe('light')
  })

  it('respects a previously saved theme from localStorage', () => {
    localStorage.setItem('fwp_theme', 'dark')

    renderWithTheme()

    expect(screen.getByTestId('current-theme').textContent).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
})
