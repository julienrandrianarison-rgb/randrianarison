/** Petits éléments décoratifs de fête (serveur, sans JavaScript). */

export function Garland({ count = 30, className = '' }: { count?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`garland ${className}`}>
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className="bulb" style={{ ['--d' as string]: `${(index % 7) * 0.37}s` }} />
      ))}
    </div>
  )
}

export function Snowfall() {
  return <div aria-hidden="true" className="snow" />
}

export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-3 text-gold ${className}`}>
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-soft" />
      <svg viewBox="0 0 24 24" className="size-5 fill-current">
        <path d="M12 1.5l2.2 6.3 6.3 2.2-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-2.2z" />
      </svg>
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-soft" />
    </div>
  )
}
