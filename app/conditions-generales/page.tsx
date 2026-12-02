import type { Metadata } from 'next'
import { DELIVERY_FEE_AR } from '@/lib/cart-rules'
import { formatAr } from '@/lib/format'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Conditions générales de vente',
  description: 'Conditions de commande, de livraison et d’annulation des bûches de Noël Randrianarison.',
  alternates: { canonical: '/conditions-generales' },
}

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-3">
        <h1 className="font-serif text-4xl">Conditions générales de vente</h1>
        <p className="text-muted-foreground">
          Ces conditions s’appliquent à toute commande passée sur le site {SITE.name} ou par WhatsApp.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">1. Produits et prix</h2>
        <p>
          Nous vendons des bûches de Noël préparées à Madagascar, en onze saveurs et cinq tailles.
          Les prix sont indiqués en Ariary (Ar). Les photos sont données à titre indicatif.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">2. Commande</h2>
        <p>
          Une commande se valide depuis votre compte client. Le total affiché est une estimation
          jusqu’à la confirmation de la commande par notre équipe, par WhatsApp ou par téléphone.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">3. Livraison</h2>
        <p>
          Les frais de livraison débutent à {formatAr(DELIVERY_FEE_AR)}. Le montant définitif dépend
          de votre zone et vous est confirmé avant la livraison. La date de livraison est convenue
          avec vous lors de la confirmation.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">4. Paiement</h2>
        <p>
          Les modalités de paiement vous sont communiquées lors de la confirmation de votre commande.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">5. Modification et annulation</h2>
        <p>
          Vous pouvez modifier ou annuler votre commande en nous contactant avant sa préparation.
          Une fois la bûche préparée, l’annulation n’est plus possible.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">6. Allergènes</h2>
        <p>
          Nos bûches contiennent en général du gluten, des œufs et du lait, et certaines contiennent
          des fruits à coque. Signalez toute allergie avant de valider votre commande.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl">7. Contact et litiges</h2>
        <p>
          Pour toute question ou réclamation : {SITE.phoneDisplay} (téléphone ou WhatsApp). Les
          présentes conditions sont soumises au droit malgache.
        </p>
      </section>
    </article>
  )
}
