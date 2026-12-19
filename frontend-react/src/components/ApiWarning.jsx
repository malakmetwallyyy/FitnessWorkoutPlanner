// Non-blocking warning shown when the mock API cannot be reached.
// The app keeps working with local data, so pages render this banner above
// their normal content instead of replacing the page with an error screen.
function ApiWarning({ message }) {
  if (!message) return null

  return (
    <section
      role="status"
      aria-live="polite"
      className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
    >
      <strong className="font-semibold">Offline mode:</strong> {message}
    </section>
  )
}

export default ApiWarning
