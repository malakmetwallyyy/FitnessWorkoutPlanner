// Save data in localStorage
export function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

// Get data from localStorage
export function getData(key) {
  const data = localStorage.getItem(key)

  if (data) {
    return JSON.parse(data)
  }

  return null
}

// Remove data from localStorage
export function removeData(key) {
  localStorage.removeItem(key)
}