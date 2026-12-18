
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Check if a field is empty
export function isRequired(value) {
  return typeof value === 'string' && value.trim() !== ''
}

// Check if an email is valid
export function isValidEmail(email) {
  return EMAIL_REGEX.test(email)
}

// Check if a password has at least 8 characters
export function isValidPassword(password) {
  return password.length >= 8
}

// Check if two passwords match
export function passwordsMatch(password, confirmPassword) {
  return password === confirmPassword
}

// Calculate age from date of birth
export function calculateAge(dob) {
  const birth = new Date(dob)
  const today = new Date()

  let age = today.getFullYear() - birth.getFullYear()

  const monthDiff = today.getMonth() - birth.getMonth()

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birth.getDate())
  ) {
    age--
  }

  return age
}

// Validate login form
export function validateLogin({ email, password }) {
  const errors = {}

  if (!isRequired(email)) {
    errors.email = 'Enter your email address.'
  } else if (!isValidEmail(email.trim())) {
    errors.email = 'Enter a valid email, like name@example.com.'
  }

  if (!password) {
    errors.password = 'Enter your password.'
  }

  return errors
}

// Validate registration form
export function validateRegister(values) {
  const errors = {}

  // Validate full name
  if (!isRequired(values.fullName)) {
    errors.fullName = 'Enter your full name.'
  } else if (values.fullName.trim().length < 3) {
    errors.fullName = 'Your name must be at least 3 characters.'
  }

  // Validate date of birth
  if (!values.dob) {
    errors.dob = 'Choose your date of birth.'
  } else if (new Date(values.dob) > new Date()) {
    errors.dob = 'Date of birth cannot be in the future.'
  } else {
    const age = calculateAge(values.dob)

    if (age < 12 || age > 100) {
      errors.dob = 'Age must be between 12 and 100.'
    }
  }

  // Validate email
  if (!isRequired(values.email)) {
    errors.email = 'Enter your email address.'
  } else if (!isValidEmail(values.email.trim())) {
    errors.email = 'Enter a valid email, like name@example.com.'
  }

  // Validate password
  if (!values.password) {
    errors.password = 'Create a password.'
  } else if (!isValidPassword(values.password)) {
    errors.password = 'Use at least 8 characters.'
  } else if (
    !/\d/.test(values.password) ||
    !/[A-Za-z]/.test(values.password)
  ) {
    errors.password = 'Use both letters and numbers.'
  }

  // Validate confirm password
  if (!values.confirmPassword) {
    errors.confirmPassword = 'Confirm your password.'
  } else if (!passwordsMatch(values.password, values.confirmPassword)) {
    errors.confirmPassword = 'The passwords do not match.'
  }

  return errors
}