// Simple toast utility - can be extended with a proper toast library
const toasts = []

export function showToast(message, type = 'info') {
  const id = Date.now()
  toasts.push({ id, message, type })
  setTimeout(() => {
    const idx = toasts.findIndex((t) => t.id === id)
    if (idx > -1) toasts.splice(idx, 1)
  }, 3000)
  return id
}

export function getToasts() {
  return toasts
}
