import { describe, it, expect, beforeEach, afterEach } from 'vitest'

import { saveData, getData, removeData } from '../frontend-react/src/utils/storage'

describe('storage utils', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('saves and retrieves an object', () => {
    saveData('test-key', { a: 1, b: 'hello' })
    expect(getData('test-key')).toEqual({ a: 1, b: 'hello' })
  })

  it('returns null for a missing key', () => {
    expect(getData('missing-key')).toBeNull()
  })

  it('removes stored data', () => {
    saveData('test-key', { a: 1 })
    removeData('test-key')
    expect(getData('test-key')).toBeNull()
  })
})
