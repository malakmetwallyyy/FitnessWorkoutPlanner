import { describe, it, expect, beforeEach, afterEach } from 'vitest'

import { renderHook, act } from '@testing-library/react'
import useLocalStorage from '../frontend-react/src/hooks/useLocalStorage'

describe('useLocalStorage hook', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('returns the initial value when nothing is stored', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))
    expect(result.current[0]).toBe('initial')
  })

  it('persists the updated value to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))

    act(() => {
      result.current[1]('updated')
    })

    expect(localStorage.getItem('test-key')).toBe('"updated"')
    expect(result.current[0]).toBe('updated')
  })

  it('reads an existing value from localStorage on init', () => {
    localStorage.setItem('test-key', JSON.stringify('existing'))

    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'))
    expect(result.current[0]).toBe('existing')
  })
})
