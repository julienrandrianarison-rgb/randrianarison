import Link from 'next/link'
import { cn } from '@/lib/utils'

/** Emblème vectoriel : une bûche de Noël, du houx et une étoile dorée. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Randrianarison, bûches de Noël"
      className={cn('size-12 shrink-0', className)}
    >
      <circle cx="32" cy="32" r="31" fill="#173528" />
      <circle cx="32" cy="32" r="28" fill="none" stroke="#c9a35b" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="25.5" fill="none" stroke="#c9a35b" strokeOpacity="0.35" strokeWidth="0.6" />
      {/* étoile */}
      <path
        d="M32 7.5l1.9 4.6 4.6 1.9-4.6 1.9L32 20.5l-1.9-4.6-4.6-1.9 4.6-1.9z"
        fill="#f3dca0"
      />
      {/* bûche */}
      <rect x="13" y="30" width="33" height="17" rx="7" fill="#5b3220" />
      <path d="M17 36h14M20 41h18M16 44h10" stroke="#7d4a2e" strokeWidth="1.3" strokeLinecap="round" />
      <path
        d="M16.5 32.2q3.6 3.4 7.2 0t7.2 0 7.2 0 6 0"
        fill="none"
        stroke="#fff4dc"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <ellipse cx="46" cy="38.5" rx="6.2" ry="8.5" fill="#efd2a6" stroke="#4a2818" strokeWidth="1.2" />
      <ellipse cx="46" cy="38.5" rx="3.8" ry="5.4" fill="none" stroke="#a9744a" strokeWidth="1" />
      <ellipse cx="46" cy="38.5" rx="1.4" ry="2.2" fill="none" stroke="#a9744a" strokeWidth="1" />
      {/* houx */}
      <path d="M19.5 31c-.6-5.5 4.8-8.6 9.4-5.6-2.6 3.4-5.6 5.6-9.4 5.6z" fill="#4f9a68" />
      <path d="M31 30.5c1-5.6 6.6-7 9.6-3.6-3 3.2-6.2 4.6-9.6 3.6z" fill="#3b7d52" />
      <circle cx="29.5" cy="29.4" r="2.1" fill="#d63a49" />
      <circle cx="26.6" cy="31" r="1.8" fill="#b92d3b" />
      <circle cx="32.2" cy="31" r="1.8" fill="#c8323f" />
      {/* étincelles */}
      <path d="M13.5 20l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z" fill="#c9a35b" />
      <path d="M50 18l.7 1.6 1.6.7-1.6.7L50 22.6l-.7-1.6-1.6-.7 1.6-.7z" fill="#c9a35b" />
    </svg>
  )
}

type LogoProps = {
  /** `light` = fond sombre (texte clair). */
  tone?: 'dark' | 'light'
  className?: string
}

export function Logo({ tone = 'dark', className }: LogoProps) {
  const isLight = tone === 'light'
  return (
    <Link
      href="/"
      aria-label="Randrianarison, bûches de Noël – accueil"
      className={cn('group flex items-center gap-3.5', className)}
    >
      <LogoMark className="size-14 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif text-2xl font-semibold tracking-tight sm:text-[1.75rem]',
            isLight ? 'text-background' : 'text-evergreen',
          )}
        >
          Randrianarison
        </span>
        <span
          className={cn(
            'mt-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.32em]',
            isLight ? 'text-gold-soft' : 'text-primary',
          )}
        >
          Bûches de Noël
        </span>
      </span>
    </Link>
  )
}
