import type { Metadata } from 'next'
import { ProductCard } from '@/components/product-card'
import { SizeFilter } from '@/components/catalog/size-filter'
import { getAvailableProducts } from '@/lib/catalog'

const SERVING_SIZES = [4, 6, 8, 10, 12]

export const metadata: Metadata = {
  title: 'Nos bûches de Noël',
  description:
    'Onze saveurs de bûches de Noël en cinq tailles, de 4 à 12 personnes. Commandez en ligne à Madagascar.',
  alternates: { canonical: '/buches' },
}

type CataloguePageProps = {
  searchParams: Promise<{ taille?: string }>
}

export default async function CataloguePage({ searchParams }: CataloguePageProps) {
  const { taille } = await searchParams
  const requestedServings = Number(taille)
  const servings = SERVING_SIZES.includes(requestedServings) ? requestedServings : null
  const products = await getAvailableProducts(servings ?? undefined)

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <header className="max-w-2xl space-y-3">
        <h1 className="font-serif text-4xl text-balance">Nos bûches de Noël</h1>
        <p className="text-muted-foreground">
          Onze saveurs en cinq tailles. Choisissez la taille de votre tablée, puis la saveur qui
          vous plaît.
        </p>
      </header>

      <SizeFilter activeServings={servings} />

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {products.length} bûche{products.length > 1 ? 's' : ''}
      </p>

      {products.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
          Aucune bûche n’est disponible pour cette taille pour le moment.
        </p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
