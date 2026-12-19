// Skeleton placeholder shown in place of content while it loads.
function Skeleton({ className = '', isCircle = false }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800 ${isCircle ? 'rounded-full' : ''} ${className}`}
      aria-hidden="true"
    />
  )
}

export default Skeleton
