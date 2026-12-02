import Link from 'next/link'
import { cn } from '@/lib/utils'

const SERVING_SIZES = [4, 6, 8, 10, 12]

type SizeFilterProps = {
  activeServings: number | null
}

export function SizeFilter({ activeServings }: SizeFilterProps) {
  const options = [
    { value: null, label: 'Toutes les tailles', href: '/buches' },
    ...SERVING_SIZES.map((servings) => ({
      value: servings,
      label: `${servings} personnes`,
      href: `/buches?taille=${servings}`,
    })),
  ]

  return (
    <nav aria-label="Filtrer par taille">
      <ul className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = option.value === activeServings
          return (
            <li key={option.href}>
              <Link
                href={option.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex h-9 items-center rounded-full border px-4 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-evergreen bg-evergreen text-background'
                    : 'border-border bg-card hover:bg-muted',
                )}
              >
                {option.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
