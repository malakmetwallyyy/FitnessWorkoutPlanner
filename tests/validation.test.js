import { describe, it, expect } from 'vitest'

import {
  validateLogin,
  validateRegister,
  isValidEmail,
  isValidPassword
} from '../frontend-react/src/utils/validation'

describe('validation utils', () => {
  it('accepts a valid login', () => {
    const errors = validateLogin({ email: 'a@b.com', password: 'Password1' })
    expect(errors).toEqual({})
  })

  it('rejects an empty email on login', () => {
    const errors = validateLogin({ email: '', password: 'Password1' })
    expect(errors.email).toBeDefined()
  })

  it('rejects an invalid email format', () => {
    const errors = validateLogin({ email: 'not-an-email', password: 'Password1' })
    expect(errors.email).toBeDefined()
  })

  it('accepts a valid email', () => {
    expect(isValidEmail('name@example.com')).toBe(true)
    expect(isValidEmail('invalid')).toBe(false)
  })

  it('accepts a password with at least 8 characters', () => {
    expect(isValidPassword('Password1')).toBe(true)
    expect(isValidPassword('short')).toBe(false)
  })

  it('accepts a valid registration', () => {
    const errors = validateRegister({
      fullName: 'John Doe',
      dob: '2000-01-01',
      gender: 'Male',
      goal: 'Lose Weight',
      email: 'john@example.com',
      password: 'Pass1234',
      confirmPassword: 'Pass1234'
    })
    expect(errors).toEqual({})
  })

  it('rejects a short registration password', () => {
    const errors = validateRegister({
      fullName: 'John Doe',
      dob: '2000-01-01',
      gender: 'Male',
      goal: 'Lose Weight',
      email: 'john@example.com',
      password: 'short',
      confirmPassword: 'short'
    })
    expect(errors.password).toBeDefined()
  })

  it('rejects mismatched registration passwords', () => {
    const errors = validateRegister({
      fullName: 'John Doe',
      dob: '2000-01-01',
      gender: 'Male',
      goal: 'Lose Weight',
      email: 'john@example.com',
      password: 'Pass1234',
      confirmPassword: 'Pass1235'
    })
    expect(errors.confirmPassword).toBeDefined()
  })
})
