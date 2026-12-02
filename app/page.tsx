import Link from 'next/link'
import { HeroSection } from '@/components/home/hero-section'
import { ProcessSection } from '@/components/home/process-section'
import { ProductCard } from '@/components/product-card'
import { buttonVariants } from '@/components/ui/button'
import { getFeaturedProducts } from '@/lib/catalog'

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts(4)

  return (
    <>
      <HeroSection />

      <section aria-labelledby="featured-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-3">
            <h2 id="featured-title" className="font-serif text-3xl">
              Les incontournables
            </h2>
            <p className="text-muted-foreground">Nos bûches pour 6 personnes.</p>
          </div>
          <Link href="/buches" className={buttonVariants({ variant: 'outline' })}>
            Toutes les bûches
          </Link>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      <ProcessSection />
    </>
  )
}
