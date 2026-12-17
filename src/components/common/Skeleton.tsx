interface SkeletonProps {
  className?: string
}

/** Loading placeholder block: size and shape come from `className`. */
export function Skeleton({ className = '' }: SkeletonProps) {
  return <div aria-hidden="true" className={`skeleton ${className}`} />
}
