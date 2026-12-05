// Check if a field is empty
export function isRequired(value) {
  return value.trim() !== ''
}

// Check if an email is valid
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Check if a password has at least 8 characters
export function isValidPassword(password) {
  return password.length >= 8
}

// Check if two passwords match
export function passwordsMatch(password, confirmPassword) {
  return password === confirmPassword
}