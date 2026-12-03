import Image from 'next/image'
import Link from 'next/link'
import { Ornament } from '@/components/festive'
import { FLAVORS } from '@/lib/flavors'

export function FlavorsSection() {
  return (
    <section aria-labelledby="flavors-title" className="container-fluid py-20">
      <div className="mx-auto mb-12 max-w-3xl space-y-4 text-center">
        <Ornament />
        <h2 id="flavors-title" className="font-serif text-4xl text-balance sm:text-5xl">
          Onze saveurs, onze façons de fêter
        </h2>
        <p className="text-lg text-muted-foreground">
          Intense, fruitée, gourmande ou délicate : il y a une bûche pour chaque convive.
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 2xl:grid-cols-11">
        {FLAVORS.map((flavor) => (
          <li key={flavor.slug}>
            <Link href={`/buches/${flavor.slug}-6`} className="group flex flex-col items-center gap-3 text-center">
              <span className="relative block aspect-square w-full overflow-hidden rounded-full border-2 border-gold-soft/60 bg-muted shadow-md ring-4 ring-transparent transition-all duration-300 group-hover:scale-105 group-hover:ring-gold-soft/40">
                <Image
                  src={`/images/products/${flavor.slug}.png`}
                  alt=""
                  fill
                  sizes="(min-width: 1536px) 9vw, (min-width: 1024px) 16vw, (min-width: 640px) 30vw, 45vw"
                  className="object-cover"
                />
              </span>
              <span className="font-serif text-lg leading-tight group-hover:text-primary">
                {flavor.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
