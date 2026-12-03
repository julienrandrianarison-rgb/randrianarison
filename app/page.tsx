import Link from 'next/link'
import { Ornament } from '@/components/festive'
import { FinalCta } from '@/components/home/final-cta'
import { FlavorsSection } from '@/components/home/flavors-section'
import { HeroSection } from '@/components/home/hero-section'
import { MomentsSection } from '@/components/home/moments-section'
import { ProcessSection } from '@/components/home/process-section'
import { ProductCard } from '@/components/product-card'
import { buttonVariants } from '@/components/ui/button'
import { getFeaturedProducts } from '@/lib/catalog'
import { cn } from '@/lib/utils'

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts(4)

  return (
    <>
      <HeroSection />
      <MomentsSection />

      <section aria-labelledby="featured-title" className="container-fluid py-16">
        <div className="mx-auto mb-12 max-w-3xl space-y-4 text-center">
          <Ornament />
          <h2 id="featured-title" className="font-serif text-4xl text-balance sm:text-5xl">
            Les incontournables de la table de Noël
          </h2>
          <p className="text-lg text-muted-foreground">
            Nos bûches pour 6 personnes, les plus choisies pour une belle tablée.
          </p>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <li key={product.id} className="h-full">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link
            href="/buches"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-12 rounded-full px-8')}
          >
            Découvrir toutes les bûches
          </Link>
        </div>
      </section>

      <FlavorsSection />
      <ProcessSection />
      <FinalCta />
    </>
  )
}
